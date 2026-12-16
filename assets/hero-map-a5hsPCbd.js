const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/webgl-device-rUeJjfhd.js","assets/preload-helper-DoTW1_Or.js","assets/preload-helper-DKK49osA.css","assets/shell-DqA4dCib.js","assets/header-eaFGaeaX.js"])))=>i.map(i=>d[i]);
import{_ as Tu}from"./preload-helper-DoTW1_Or.js";import"./shell-DqA4dCib.js";const Fa=[[121.47,31.23],[139.69,35.69],[103.82,1.35],[151.21,-33.87],[55.27,25.2],[-.13,51.51],[13.4,52.52],[28.05,-26.2],[-74.01,40.71],[-122.42,37.77],[-46.63,-23.55],[-99.13,19.43],[77.21,28.61],[106.85,-6.21],[-58.38,-34.6],[31.24,30.04]],ky=[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,12],[2,3],[2,7],[2,13],[4,7],[4,15],[5,8],[5,10],[5,15],[8,9],[8,10],[8,11],[9,11],[10,14],[11,14]];function V(t,e,n=Error){if(!t)throw new n(`[l7] ${e}`)}const $y=["getCenter","getZoom","getBearing","getPitch","getContainer","on","off"],Gy=["getCenter","getZoom","getRotation","getPitch","getContainer","on","off"];function Or(t,e){if(typeof t!="object"||t===null)return!1;const n=t;return e.every(i=>typeof n[i]=="function")}function Cd(t){return Or(t,$y)}function Id(t){return Or(t,Gy)}function Ed(t){return Or(t,["getContainer","getCenter","getZoom","getHeading","getTilt","setCenter","setZoom","setHeading","setTilt","addEventListener","removeEventListener"])}function zy(t){return Id(t)&&Or(t,["projectToContainer","setCenter","setZoom","setRotation","setPitch"])}function Vc(t){return Or(t,["getDiv","getCenter","getZoom","getHeading","getTilt","moveCamera","addListener"])}function Da(t){return Cd(t)||Id(t)||Ed(t)||Vc(t)}function Hy(t){return Vc(t)?t.getDiv():t.getContainer()}const jy={EPSILON:1e-12,debug:!1,precision:4,printTypes:!1,printDegrees:!1,printRowMajor:!0,_cartographicRadians:!1};globalThis.mathgl=globalThis.mathgl||{config:{...jy}};const Bt=globalThis.mathgl.config;function Wy(t,{precision:e=Bt.precision}={}){return t=Ky(t),`${parseFloat(t.toPrecision(e))}`}function Fs(t){return Array.isArray(t)||ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Ld(t,e,n){const i=Bt.EPSILON;try{if(t===e)return!0;if(Fs(t)&&Fs(e)){if(t.length!==e.length)return!1;for(let r=0;r<t.length;++r)if(!Ld(t[r],e[r]))return!1;return!0}return t&&t.equals?t.equals(e):e&&e.equals?e.equals(t):typeof t=="number"&&typeof e=="number"?Math.abs(t-e)<=Bt.EPSILON*Math.max(1,Math.abs(t),Math.abs(e)):!1}finally{Bt.EPSILON=i}}function Ky(t){return Math.round(t/Bt.EPSILON)*Bt.EPSILON}class kc extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,n=0){for(let i=0;i<this.ELEMENTS;++i)this[i]=e[i+n];return this.check()}toArray(e=[],n=0){for(let i=0;i<this.ELEMENTS;++i)e[n+i]=this[i];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){return e===this?this:Fs(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toString(){return this.formatString(Bt)}formatString(e){let n="";for(let i=0;i<this.ELEMENTS;++i)n+=(i>0?", ":"")+Wy(this[i],e);return`${e.printTypes?this.constructor.name:""}[${n}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let n=0;n<this.ELEMENTS;++n)if(!Ld(this[n],e[n]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let n=0;n<this.ELEMENTS;++n)if(this[n]!==e[n])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,n,i){if(i===void 0)return this.lerp(this,e,n);for(let r=0;r<this.ELEMENTS;++r){const s=e[r],o=typeof n=="number"?n:n[r];this[r]=s+i*(o-s)}return this.check()}min(e){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.min(e[n],this[n]);return this.check()}max(e){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.max(e[n],this[n]);return this.check()}clamp(e,n){for(let i=0;i<this.ELEMENTS;++i)this[i]=Math.min(Math.max(this[i],e[i]),n[i]);return this.check()}add(...e){for(const n of e)for(let i=0;i<this.ELEMENTS;++i)this[i]+=n[i];return this.check()}subtract(...e){for(const n of e)for(let i=0;i<this.ELEMENTS;++i)this[i]-=n[i];return this.check()}scale(e){if(typeof e=="number")for(let n=0;n<this.ELEMENTS;++n)this[n]*=e;else for(let n=0;n<this.ELEMENTS&&n<e.length;++n)this[n]*=e[n];return this.check()}multiplyByScalar(e){for(let n=0;n<this.ELEMENTS;++n)this[n]*=e;return this.check()}check(){if(Bt.debug&&!this.validate())throw new Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let n=0;n<this.ELEMENTS;++n)e=e&&Number.isFinite(this[n]);return e}}function qy(t,e){if(t.length!==e)return!1;for(let n=0;n<t.length;++n)if(!Number.isFinite(t[n]))return!1;return!0}function rt(t){if(!Number.isFinite(t))throw new Error(`Invalid number ${JSON.stringify(t)}`);return t}function Es(t,e,n=""){if(Bt.debug&&!qy(t,e))throw new Error(`math.gl: ${n} some fields set to invalid numbers'`);return t}class Rd extends kc{toString(){let e="[";if(Bt.printRowMajor){e+="row-major:";for(let n=0;n<this.RANK;++n)for(let i=0;i<this.RANK;++i)e+=` ${this[i*this.RANK+n]}`}else{e+="column-major:";for(let n=0;n<this.ELEMENTS;++n)e+=` ${this[n]}`}return e+="]",e}getElementIndex(e,n){return n*this.RANK+e}getElement(e,n){return this[n*this.RANK+e]}setElement(e,n,i){return this[n*this.RANK+e]=rt(i),this}getColumn(e,n=new Array(this.RANK).fill(-0)){const i=e*this.RANK;for(let r=0;r<this.RANK;++r)n[r]=this[i+r];return n}setColumn(e,n){const i=e*this.RANK;for(let r=0;r<this.RANK;++r)this[i+r]=n[r];return this}}function Au(t,e){if(!t)throw new Error(`math.gl assertion ${e}`)}let Xy=class extends kc{get x(){return this[0]}set x(e){this[0]=rt(e)}get y(){return this[1]}set y(e){this[1]=rt(e)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let e=0;for(let n=0;n<this.ELEMENTS;++n)e+=this[n]*this[n];return e}magnitudeSquared(){return this.lengthSquared()}distance(e){return Math.sqrt(this.distanceSquared(e))}distanceSquared(e){let n=0;for(let i=0;i<this.ELEMENTS;++i){const r=this[i]-e[i];n+=r*r}return rt(n)}dot(e){let n=0;for(let i=0;i<this.ELEMENTS;++i)n+=this[i]*e[i];return rt(n)}normalize(){const e=this.magnitude();if(e!==0)for(let n=0;n<this.ELEMENTS;++n)this[n]/=e;return this.check()}multiply(...e){for(const n of e)for(let i=0;i<this.ELEMENTS;++i)this[i]*=n[i];return this.check()}divide(...e){for(const n of e)for(let i=0;i<this.ELEMENTS;++i)this[i]/=n[i];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(e){return this.distance(e)}distanceToSquared(e){return this.distanceSquared(e)}getComponent(e){return Au(e>=0&&e<this.ELEMENTS,"index is out of range"),rt(this[e])}setComponent(e,n){return Au(e>=0&&e<this.ELEMENTS,"index is out of range"),this[e]=n,this.check()}addVectors(e,n){return this.copy(e).add(n)}subVectors(e,n){return this.copy(e).subtract(n)}multiplyVectors(e,n){return this.copy(e).multiply(n)}addScaledVector(e,n){for(let i=0;i<this.ELEMENTS;++i)this[i]+=e[i]*n;return this.check()}};const $e=1e-6;let Ua=typeof Float32Array<"u"?Float32Array:Array;function Cu(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t}function Yy(t,e){return t[0]=-e[0],t[1]=-e[1],t}function Pd(t,e,n,i){const r=e[0],s=e[1];return t[0]=r+i*(n[0]-r),t[1]=s+i*(n[1]-s),t}function Zy(t,e,n){const i=e[0],r=e[1];return t[0]=n[0]*i+n[3]*r+n[6],t[1]=n[1]*i+n[4]*r+n[7],t}function Jy(t,e,n){const i=e[0],r=e[1];return t[0]=n[0]*i+n[4]*r+n[12],t[1]=n[1]*i+n[5]*r+n[13],t}function Qy(t,e,n){const i=e[0],r=e[1],s=n[3]*i+n[7]*r||1;return t[0]=(n[0]*i+n[4]*r)/s,t[1]=(n[1]*i+n[5]*r)/s,t}function Nd(t,e,n){const i=e[0],r=e[1],s=e[2],o=n[3]*i+n[7]*r+n[11]*s||1;return t[0]=(n[0]*i+n[4]*r+n[8]*s)/o,t[1]=(n[1]*i+n[5]*r+n[9]*s)/o,t[2]=(n[2]*i+n[6]*r+n[10]*s)/o,t}function eb(t,e,n){const i=e[0],r=e[1];return t[0]=n[0]*i+n[2]*r,t[1]=n[1]*i+n[3]*r,t[2]=e[2],t}function tb(t,e,n){const i=e[0],r=e[1],s=e[2];return t[0]=n[0]*i+n[3]*r+n[6]*s,t[1]=n[1]*i+n[4]*r+n[7]*s,t[2]=n[2]*i+n[5]*r+n[8]*s,t[3]=e[3],t}function nb(){const t=new Ua(3);return Ua!==Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t}function ib(t){const e=t[0],n=t[1],i=t[2];return Math.sqrt(e*e+n*n+i*i)}function Iu(t,e,n){const i=new Ua(3);return i[0]=t,i[1]=e,i[2]=n,i}function rb(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t[2]=e[2]+n[2],t}function sb(t,e,n){return t[0]=e[0]*n[0],t[1]=e[1]*n[1],t[2]=e[2]*n[2],t}function ob(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t}function ab(t,e){const n=e[0],i=e[1],r=e[2];let s=n*n+i*i+r*r;return s>0&&(s=1/Math.sqrt(s)),t[0]=e[0]*s,t[1]=e[1]*s,t[2]=e[2]*s,t}function Bd(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function Ls(t,e,n){const i=e[0],r=e[1],s=e[2],o=n[0],a=n[1],c=n[2];return t[0]=r*c-s*a,t[1]=s*o-i*c,t[2]=i*a-r*o,t}function Od(t,e,n){const i=e[0],r=e[1],s=e[2];let o=n[3]*i+n[7]*r+n[11]*s+n[15];return o=o||1,t[0]=(n[0]*i+n[4]*r+n[8]*s+n[12])/o,t[1]=(n[1]*i+n[5]*r+n[9]*s+n[13])/o,t[2]=(n[2]*i+n[6]*r+n[10]*s+n[14])/o,t}function Fd(t,e,n){const i=e[0],r=e[1],s=e[2];return t[0]=i*n[0]+r*n[3]+s*n[6],t[1]=i*n[1]+r*n[4]+s*n[7],t[2]=i*n[2]+r*n[5]+s*n[8],t}function cb(t,e,n){const i=n[0],r=n[1],s=n[2],o=n[3],a=e[0],c=e[1],l=e[2];let u=r*l-s*c,f=s*a-i*l,h=i*c-r*a,d=r*h-s*f,p=s*u-i*h,m=i*f-r*u;const g=o*2;return u*=g,f*=g,h*=g,d*=2,p*=2,m*=2,t[0]=a+u+d,t[1]=c+f+p,t[2]=l+h+m,t}function lb(t,e,n,i){const r=[],s=[];return r[0]=e[0]-n[0],r[1]=e[1]-n[1],r[2]=e[2]-n[2],s[0]=r[0],s[1]=r[1]*Math.cos(i)-r[2]*Math.sin(i),s[2]=r[1]*Math.sin(i)+r[2]*Math.cos(i),t[0]=s[0]+n[0],t[1]=s[1]+n[1],t[2]=s[2]+n[2],t}function ub(t,e,n,i){const r=[],s=[];return r[0]=e[0]-n[0],r[1]=e[1]-n[1],r[2]=e[2]-n[2],s[0]=r[2]*Math.sin(i)+r[0]*Math.cos(i),s[1]=r[1],s[2]=r[2]*Math.cos(i)-r[0]*Math.sin(i),t[0]=s[0]+n[0],t[1]=s[1]+n[1],t[2]=s[2]+n[2],t}function fb(t,e,n,i){const r=[],s=[];return r[0]=e[0]-n[0],r[1]=e[1]-n[1],r[2]=e[2]-n[2],s[0]=r[0]*Math.cos(i)-r[1]*Math.sin(i),s[1]=r[0]*Math.sin(i)+r[1]*Math.cos(i),s[2]=r[2],t[0]=s[0]+n[0],t[1]=s[1]+n[1],t[2]=s[2]+n[2],t}function hb(t,e){const n=t[0],i=t[1],r=t[2],s=e[0],o=e[1],a=e[2],c=Math.sqrt((n*n+i*i+r*r)*(s*s+o*o+a*a)),l=c&&Bd(t,e)/c;return Math.acos(Math.min(Math.max(l,-1),1))}const db=sb,pb=ib,zo=[0,0,0];let ns;class _e extends Xy{static get ZERO(){return ns||(ns=new _e(0,0,0),Object.freeze(ns)),ns}constructor(e=0,n=0,i=0){super(-0,-0,-0),arguments.length===1&&Fs(e)?this.copy(e):(Bt.debug&&(rt(e),rt(n),rt(i)),this[0]=e,this[1]=n,this[2]=i)}set(e,n,i){return this[0]=e,this[1]=n,this[2]=i,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this.check()}fromObject(e){return Bt.debug&&(rt(e.x),rt(e.y),rt(e.z)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this.check()}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e}get ELEMENTS(){return 3}get z(){return this[2]}set z(e){this[2]=rt(e)}angle(e){return hb(this,e)}cross(e){return Ls(this,this,e),this.check()}rotateX({radians:e,origin:n=zo}){return lb(this,this,n,e),this.check()}rotateY({radians:e,origin:n=zo}){return ub(this,this,n,e),this.check()}rotateZ({radians:e,origin:n=zo}){return fb(this,this,n,e),this.check()}transform(e){return this.transformAsPoint(e)}transformAsPoint(e){return Od(this,this,e),this.check()}transformAsVector(e){return Nd(this,this,e),this.check()}transformByMatrix3(e){return Fd(this,this,e),this.check()}transformByMatrix2(e){return eb(this,this,e),this.check()}transformByQuaternion(e){return cb(this,this,e),this.check()}}function mb(t,e){if(t===e){const n=e[1],i=e[2],r=e[5];t[1]=e[3],t[2]=e[6],t[3]=n,t[5]=e[7],t[6]=i,t[7]=r}else t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8];return t}function gb(t,e){const n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=-u*s+a*c,d=l*s-o*c;let p=n*f+i*h+r*d;return p?(p=1/p,t[0]=f*p,t[1]=(-u*i+r*l)*p,t[2]=(a*i-r*o)*p,t[3]=h*p,t[4]=(u*n-r*c)*p,t[5]=(-a*n+r*s)*p,t[6]=d*p,t[7]=(-l*n+i*c)*p,t[8]=(o*n-i*s)*p,t):null}function yb(t){const e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],a=t[6],c=t[7],l=t[8];return e*(l*s-o*c)+n*(-l*r+o*a)+i*(c*r-s*a)}function Eu(t,e,n){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=n[0],d=n[1],p=n[2],m=n[3],g=n[4],b=n[5],v=n[6],y=n[7],_=n[8];return t[0]=h*i+d*o+p*l,t[1]=h*r+d*a+p*u,t[2]=h*s+d*c+p*f,t[3]=m*i+g*o+b*l,t[4]=m*r+g*a+b*u,t[5]=m*s+g*c+b*f,t[6]=v*i+y*o+_*l,t[7]=v*r+y*a+_*u,t[8]=v*s+y*c+_*f,t}function bb(t,e,n){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=n[0],d=n[1];return t[0]=i,t[1]=r,t[2]=s,t[3]=o,t[4]=a,t[5]=c,t[6]=h*i+d*o+l,t[7]=h*r+d*a+u,t[8]=h*s+d*c+f,t}function vb(t,e,n){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=Math.sin(n),d=Math.cos(n);return t[0]=d*i+h*o,t[1]=d*r+h*a,t[2]=d*s+h*c,t[3]=d*o-h*i,t[4]=d*a-h*r,t[5]=d*c-h*s,t[6]=l,t[7]=u,t[8]=f,t}function Lu(t,e,n){const i=n[0],r=n[1];return t[0]=i*e[0],t[1]=i*e[1],t[2]=i*e[2],t[3]=r*e[3],t[4]=r*e[4],t[5]=r*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function _b(t,e){const n=e[0],i=e[1],r=e[2],s=e[3],o=n+n,a=i+i,c=r+r,l=n*o,u=i*o,f=i*a,h=r*o,d=r*a,p=r*c,m=s*o,g=s*a,b=s*c;return t[0]=1-f-p,t[3]=u-b,t[6]=h+g,t[1]=u+b,t[4]=1-l-p,t[7]=d-m,t[2]=h-g,t[5]=d+m,t[8]=1-l-f,t}const xb=Object.freeze([1,0,0,0,1,0,0,0,1]);class Hn extends Rd{static get IDENTITY(){return wb()}static get ZERO(){return Sb()}get ELEMENTS(){return 9}get RANK(){return 3}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this.check()}identity(){return this.copy(xb)}fromObject(e){return this.check()}fromQuaternion(e){return _b(this,e),this.check()}fromMatrix4(e){return this.set(e[0],e[1],e[2],e[4],e[5],e[6],e[8],e[9],e[10])}set(e,n,i,r,s,o,a,c,l){return this[0]=e,this[1]=n,this[2]=i,this[3]=r,this[4]=s,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this.check()}setRowMajor(e,n,i,r,s,o,a,c,l){return this[0]=e,this[1]=r,this[2]=a,this[3]=n,this[4]=s,this[5]=c,this[6]=i,this[7]=o,this[8]=l,this.check()}determinant(){return yb(this)}transpose(){return mb(this,this),this.check()}invert(){return gb(this,this),this.check()}multiplyLeft(e){return Eu(this,e,this),this.check()}multiplyRight(e){return Eu(this,this,e),this.check()}rotate(e){return vb(this,this,e),this.check()}scale(e){return Array.isArray(e)?Lu(this,this,e):Lu(this,this,[e,e]),this.check()}translate(e){return bb(this,this,e),this.check()}transform(e,n){let i;switch(e.length){case 2:i=Zy(n||[-0,-0],e,this);break;case 3:i=Fd(n||[-0,-0,-0],e,this);break;case 4:i=tb(n||[-0,-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return Es(i,e.length),i}}let is,rs=null;function Sb(){return is||(is=new Hn([0,0,0,0,0,0,0,0,0]),Object.freeze(is)),is}function wb(){return rs||(rs=new Hn,Object.freeze(rs)),rs}function Mb(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Tb(t,e){if(t===e){const n=e[1],i=e[2],r=e[3],s=e[6],o=e[7],a=e[11];t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=n,t[6]=e[9],t[7]=e[13],t[8]=i,t[9]=s,t[11]=e[14],t[12]=r,t[13]=o,t[14]=a}else t[0]=e[0],t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=e[1],t[5]=e[5],t[6]=e[9],t[7]=e[13],t[8]=e[2],t[9]=e[6],t[10]=e[10],t[11]=e[14],t[12]=e[3],t[13]=e[7],t[14]=e[11],t[15]=e[15];return t}function Dd(t,e){const n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],m=e[13],g=e[14],b=e[15],v=n*a-i*o,y=n*c-r*o,_=n*l-s*o,x=i*c-r*a,w=i*l-s*a,T=r*l-s*c,C=u*m-f*p,L=u*g-h*p,P=u*b-d*p,N=f*g-h*m,O=f*b-d*m,B=h*b-d*g;let G=v*B-y*O+_*N+x*P-w*L+T*C;return G?(G=1/G,t[0]=(a*B-c*O+l*N)*G,t[1]=(r*O-i*B-s*N)*G,t[2]=(m*T-g*w+b*x)*G,t[3]=(h*w-f*T-d*x)*G,t[4]=(c*P-o*B-l*L)*G,t[5]=(n*B-r*P+s*L)*G,t[6]=(g*_-p*T-b*y)*G,t[7]=(u*T-h*_+d*y)*G,t[8]=(o*O-a*P+l*C)*G,t[9]=(i*P-n*O-s*C)*G,t[10]=(p*w-m*_+b*v)*G,t[11]=(f*_-u*w-d*v)*G,t[12]=(a*L-o*N-c*C)*G,t[13]=(n*N-i*L+r*C)*G,t[14]=(m*y-p*x-g*v)*G,t[15]=(u*x-f*y+h*v)*G,t):null}function Ab(t){const e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],o=t[5],a=t[6],c=t[7],l=t[8],u=t[9],f=t[10],h=t[11],d=t[12],p=t[13],m=t[14],g=t[15],b=e*o-n*s,v=e*a-i*s,y=n*a-i*o,_=l*p-u*d,x=l*m-f*d,w=u*m-f*p,T=e*w-n*x+i*_,C=s*w-o*x+a*_,L=l*y-u*v+f*b,P=d*y-p*v+m*b;return c*T-r*C+g*L-h*P}function ur(t,e,n){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=e[9],d=e[10],p=e[11],m=e[12],g=e[13],b=e[14],v=e[15];let y=n[0],_=n[1],x=n[2],w=n[3];return t[0]=y*i+_*a+x*f+w*m,t[1]=y*r+_*c+x*h+w*g,t[2]=y*s+_*l+x*d+w*b,t[3]=y*o+_*u+x*p+w*v,y=n[4],_=n[5],x=n[6],w=n[7],t[4]=y*i+_*a+x*f+w*m,t[5]=y*r+_*c+x*h+w*g,t[6]=y*s+_*l+x*d+w*b,t[7]=y*o+_*u+x*p+w*v,y=n[8],_=n[9],x=n[10],w=n[11],t[8]=y*i+_*a+x*f+w*m,t[9]=y*r+_*c+x*h+w*g,t[10]=y*s+_*l+x*d+w*b,t[11]=y*o+_*u+x*p+w*v,y=n[12],_=n[13],x=n[14],w=n[15],t[12]=y*i+_*a+x*f+w*m,t[13]=y*r+_*c+x*h+w*g,t[14]=y*s+_*l+x*d+w*b,t[15]=y*o+_*u+x*p+w*v,t}function Ds(t,e,n){const i=n[0],r=n[1],s=n[2];let o,a,c,l,u,f,h,d,p,m,g,b;return e===t?(t[12]=e[0]*i+e[4]*r+e[8]*s+e[12],t[13]=e[1]*i+e[5]*r+e[9]*s+e[13],t[14]=e[2]*i+e[6]*r+e[10]*s+e[14],t[15]=e[3]*i+e[7]*r+e[11]*s+e[15]):(o=e[0],a=e[1],c=e[2],l=e[3],u=e[4],f=e[5],h=e[6],d=e[7],p=e[8],m=e[9],g=e[10],b=e[11],t[0]=o,t[1]=a,t[2]=c,t[3]=l,t[4]=u,t[5]=f,t[6]=h,t[7]=d,t[8]=p,t[9]=m,t[10]=g,t[11]=b,t[12]=o*i+u*r+p*s+e[12],t[13]=a*i+f*r+m*s+e[13],t[14]=c*i+h*r+g*s+e[14],t[15]=l*i+d*r+b*s+e[15]),t}function $c(t,e,n){const i=n[0],r=n[1],s=n[2];return t[0]=e[0]*i,t[1]=e[1]*i,t[2]=e[2]*i,t[3]=e[3]*i,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=e[7]*r,t[8]=e[8]*s,t[9]=e[9]*s,t[10]=e[10]*s,t[11]=e[11]*s,t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function Cb(t,e,n,i){let r=i[0],s=i[1],o=i[2],a=Math.sqrt(r*r+s*s+o*o),c,l,u,f,h,d,p,m,g,b,v,y,_,x,w,T,C,L,P,N,O,B,G,A;return a<$e?null:(a=1/a,r*=a,s*=a,o*=a,l=Math.sin(n),c=Math.cos(n),u=1-c,f=e[0],h=e[1],d=e[2],p=e[3],m=e[4],g=e[5],b=e[6],v=e[7],y=e[8],_=e[9],x=e[10],w=e[11],T=r*r*u+c,C=s*r*u+o*l,L=o*r*u-s*l,P=r*s*u-o*l,N=s*s*u+c,O=o*s*u+r*l,B=r*o*u+s*l,G=s*o*u-r*l,A=o*o*u+c,t[0]=f*T+m*C+y*L,t[1]=h*T+g*C+_*L,t[2]=d*T+b*C+x*L,t[3]=p*T+v*C+w*L,t[4]=f*P+m*N+y*O,t[5]=h*P+g*N+_*O,t[6]=d*P+b*N+x*O,t[7]=p*P+v*N+w*O,t[8]=f*B+m*G+y*A,t[9]=h*B+g*G+_*A,t[10]=d*B+b*G+x*A,t[11]=p*B+v*G+w*A,e!==t&&(t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t)}function Ud(t,e,n){const i=Math.sin(n),r=Math.cos(n),s=e[4],o=e[5],a=e[6],c=e[7],l=e[8],u=e[9],f=e[10],h=e[11];return e!==t&&(t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[4]=s*r+l*i,t[5]=o*r+u*i,t[6]=a*r+f*i,t[7]=c*r+h*i,t[8]=l*r-s*i,t[9]=u*r-o*i,t[10]=f*r-a*i,t[11]=h*r-c*i,t}function Ib(t,e,n){const i=Math.sin(n),r=Math.cos(n),s=e[0],o=e[1],a=e[2],c=e[3],l=e[8],u=e[9],f=e[10],h=e[11];return e!==t&&(t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*r-l*i,t[1]=o*r-u*i,t[2]=a*r-f*i,t[3]=c*r-h*i,t[8]=s*i+l*r,t[9]=o*i+u*r,t[10]=a*i+f*r,t[11]=c*i+h*r,t}function Vd(t,e,n){const i=Math.sin(n),r=Math.cos(n),s=e[0],o=e[1],a=e[2],c=e[3],l=e[4],u=e[5],f=e[6],h=e[7];return e!==t&&(t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*r+l*i,t[1]=o*r+u*i,t[2]=a*r+f*i,t[3]=c*r+h*i,t[4]=l*r-s*i,t[5]=u*r-o*i,t[6]=f*r-a*i,t[7]=h*r-c*i,t}function Eb(t,e){const n=e[0],i=e[1],r=e[2],s=e[3],o=n+n,a=i+i,c=r+r,l=n*o,u=i*o,f=i*a,h=r*o,d=r*a,p=r*c,m=s*o,g=s*a,b=s*c;return t[0]=1-f-p,t[1]=u+b,t[2]=h-g,t[3]=0,t[4]=u-b,t[5]=1-l-p,t[6]=d+m,t[7]=0,t[8]=h+g,t[9]=d-m,t[10]=1-l-f,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Lb(t,e,n,i,r,s,o){const a=1/(n-e),c=1/(r-i),l=1/(s-o);return t[0]=s*2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s*2*c,t[6]=0,t[7]=0,t[8]=(n+e)*a,t[9]=(r+i)*c,t[10]=(o+s)*l,t[11]=-1,t[12]=0,t[13]=0,t[14]=o*s*2*l,t[15]=0,t}function Rb(t,e,n,i,r){const s=1/Math.tan(e/2);if(t[0]=s/n,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,r!=null&&r!==1/0){const o=1/(i-r);t[10]=(r+i)*o,t[14]=2*r*i*o}else t[10]=-1,t[14]=-2*i;return t}const kd=Rb;function Pb(t,e,n,i,r,s,o){const a=1/(e-n),c=1/(i-r),l=1/(s-o);return t[0]=-2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*c,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=2*l,t[11]=0,t[12]=(e+n)*a,t[13]=(r+i)*c,t[14]=(o+s)*l,t[15]=1,t}const Nb=Pb;function Bb(t,e,n,i,r,s,o,a,c,l){if(!r&&!s&&!o||!e&&!n&&!i)return Xi(t,0,0,0);if((n*o-i*s!==0||i*r-e*o!==0||e*s-n*r!==0)&&(Xi(t,n*l-i*c,i*a-e*l,e*c-n*a),t[0]||t[1]||t[2]))return t;const u=Math.abs(a),f=Math.abs(c),h=Math.abs(l),d=u>=f&&u>=h?Math.sign(e)*Math.sign(a):f>=h?Math.sign(n)*Math.sign(c):Math.sign(i)*Math.sign(l);return h<=u&&h<=f?Xi(t,d*c,-d*a,0):u<=f?Xi(t,0,d*l,-d*c):Xi(t,-d*l,0,d*a)}function Xi(t,e,n,i){let r=e*e+n*n+i*i;if(r===0||r===1/0){const s=Math.max(Math.abs(e),Math.abs(n),Math.abs(i));!s||s===1/0?r=0:(e/=s,n/=s,i/=s,r=e*e+n*n+i*i)}return r>0?(r=1/Math.sqrt(r),t[0]=e*r,t[1]=n*r,t[2]=i*r):(t[0]=0,t[1]=0,t[2]=0),t}const Ob=[0,0,0];function Fb(t,e,n,i){let r,s,o,a,c,l,u,f,h,d;const p=e[0],m=e[1],g=e[2],b=i[0],v=i[1],y=i[2],_=n[0],x=n[1],w=n[2];if(Math.abs(p-_)<$e&&Math.abs(m-x)<$e&&Math.abs(g-w)<$e)return Mb(t);f=p-_,h=m-x,d=g-w;const T=f,C=h,L=d;return r=1/Math.sqrt(f*f+h*h+d*d),f*=r,h*=r,d*=r,[s,o,a]=Bb(Ob,b,v,y,T,C,L,f,h,d),c=h*a-d*o,l=d*s-f*a,u=f*o-h*s,r=Math.sqrt(c*c+l*l+u*u),r?(r=1/r,c*=r,l*=r,u*=r):(c=0,l=0,u=0),t[0]=s,t[1]=c,t[2]=f,t[3]=0,t[4]=o,t[5]=l,t[6]=h,t[7]=0,t[8]=a,t[9]=u,t[10]=d,t[11]=0,t[12]=-(s*p+o*m+a*g),t[13]=-(c*p+l*m+u*g),t[14]=-(f*p+h*m+d*g),t[15]=1,t}function Ru(t,e){const n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],m=t[13],g=t[14],b=t[15],v=e[0],y=e[1],_=e[2],x=e[3],w=e[4],T=e[5],C=e[6],L=e[7],P=e[8],N=e[9],O=e[10],B=e[11],G=e[12],A=e[13],E=e[14],R=e[15];return Math.abs(n-v)<=$e*Math.max(1,Math.abs(n),Math.abs(v))&&Math.abs(i-y)<=$e*Math.max(1,Math.abs(i),Math.abs(y))&&Math.abs(r-_)<=$e*Math.max(1,Math.abs(r),Math.abs(_))&&Math.abs(s-x)<=$e*Math.max(1,Math.abs(s),Math.abs(x))&&Math.abs(o-w)<=$e*Math.max(1,Math.abs(o),Math.abs(w))&&Math.abs(a-T)<=$e*Math.max(1,Math.abs(a),Math.abs(T))&&Math.abs(c-C)<=$e*Math.max(1,Math.abs(c),Math.abs(C))&&Math.abs(l-L)<=$e*Math.max(1,Math.abs(l),Math.abs(L))&&Math.abs(u-P)<=$e*Math.max(1,Math.abs(u),Math.abs(P))&&Math.abs(f-N)<=$e*Math.max(1,Math.abs(f),Math.abs(N))&&Math.abs(h-O)<=$e*Math.max(1,Math.abs(h),Math.abs(O))&&Math.abs(d-B)<=$e*Math.max(1,Math.abs(d),Math.abs(B))&&Math.abs(p-G)<=$e*Math.max(1,Math.abs(p),Math.abs(G))&&Math.abs(m-A)<=$e*Math.max(1,Math.abs(m),Math.abs(A))&&Math.abs(g-E)<=$e*Math.max(1,Math.abs(g),Math.abs(E))&&Math.abs(b-R)<=$e*Math.max(1,Math.abs(b),Math.abs(R))}function Pu(t){if(t.length!==16||Array.from(t).some(r=>!Number.isFinite(r))||t[3]!==0||t[7]!==0||t[11]!==0||t[15]!==1)throw new RangeError("Expected a finite affine matrix");const e=[Math.hypot(t[0],t[1],t[2]),Math.hypot(t[4],t[5],t[6]),Math.hypot(t[8],t[9],t[10])];if(e.some(r=>r===0||!Number.isFinite(r)))throw new RangeError("Singular transform");const n=Array.from({length:9},(r,s)=>t[Math.floor(s/3)*4+s%3]/e[Math.floor(s/3)]);for(const[r,s]of[[0,3],[0,6],[3,6]])if(Math.abs(n[r]*n[s]+n[r+1]*n[s+1]+n[r+2]*n[s+2])>1e-7)throw new RangeError("Sheared transforms do not have a TRS decomposition");if(n[0]*(n[4]*n[8]-n[5]*n[7])-n[3]*(n[1]*n[8]-n[2]*n[7])+n[6]*(n[1]*n[5]-n[2]*n[4])<0){e[0]=-e[0];for(let r=0;r<3;r++)n[r]=-n[r]}return{rotation:n,scale:e,translation:[t[12],t[13],t[14]]}}function Db(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t[2]=e[2]+n[2],t[3]=e[3]+n[3],t}function $d(t,e,n){return t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n,t[3]=e[3]*n,t}function Ub(t){const e=t[0],n=t[1],i=t[2],r=t[3];return Math.sqrt(e*e+n*n+i*i+r*r)}function Vb(t){const e=t[0],n=t[1],i=t[2],r=t[3];return e*e+n*n+i*i+r*r}function kb(t,e){const n=e[0],i=e[1],r=e[2],s=e[3];let o=n*n+i*i+r*r+s*s;return o>0&&(o=1/Math.sqrt(o)),t[0]=n*o,t[1]=i*o,t[2]=r*o,t[3]=s*o,t}function $b(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]}function Gb(t,e,n,i){const r=e[0],s=e[1],o=e[2],a=e[3];return t[0]=r+i*(n[0]-r),t[1]=s+i*(n[1]-s),t[2]=o+i*(n[2]-o),t[3]=a+i*(n[3]-a),t}function Gd(t,e,n){const i=e[0],r=e[1],s=e[2],o=e[3];return t[0]=n[0]*i+n[4]*r+n[8]*s+n[12]*o,t[1]=n[1]*i+n[5]*r+n[9]*s+n[13]*o,t[2]=n[2]*i+n[6]*r+n[10]*s+n[14]*o,t[3]=n[3]*i+n[7]*r+n[11]*s+n[15]*o,t}const zb=45*Math.PI/180,Hb=1,Ho=.1,jo=500,jb=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);class Q extends Rd{static get IDENTITY(){return Kb()}static get ZERO(){return Wb()}get ELEMENTS(){return 16}get RANK(){return 4}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this[9]=e[9],this[10]=e[10],this[11]=e[11],this[12]=e[12],this[13]=e[13],this[14]=e[14],this[15]=e[15],this.check()}set(e,n,i,r,s,o,a,c,l,u,f,h,d,p,m,g){return this[0]=e,this[1]=n,this[2]=i,this[3]=r,this[4]=s,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this[9]=u,this[10]=f,this[11]=h,this[12]=d,this[13]=p,this[14]=m,this[15]=g,this.check()}setRowMajor(e,n,i,r,s,o,a,c,l,u,f,h,d,p,m,g){return this[0]=e,this[1]=s,this[2]=l,this[3]=d,this[4]=n,this[5]=o,this[6]=u,this[7]=p,this[8]=i,this[9]=a,this[10]=f,this[11]=m,this[12]=r,this[13]=c,this[14]=h,this[15]=g,this.check()}toRowMajor(e){return e[0]=this[0],e[1]=this[4],e[2]=this[8],e[3]=this[12],e[4]=this[1],e[5]=this[5],e[6]=this[9],e[7]=this[13],e[8]=this[2],e[9]=this[6],e[10]=this[10],e[11]=this[14],e[12]=this[3],e[13]=this[7],e[14]=this[11],e[15]=this[15],e}identity(){return this.copy(jb)}fromObject(e){return this.check()}fromQuaternion(e){return Eb(this,e),this.check()}fromMatrix3(e){return this.set(e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1)}frustum(e){const{left:n,right:i,bottom:r,top:s,near:o=Ho,far:a=jo}=e;return a===1/0?qb(this,n,i,r,s,o):Lb(this,n,i,r,s,o,a),this.check()}lookAt(e){const{eye:n,center:i=[0,0,0],up:r=[0,1,0]}=e;return Fb(this,n,i,r),this.check()}ortho(e){const{left:n,right:i,bottom:r,top:s,near:o=Ho,far:a=jo}=e;return Nb(this,n,i,r,s,o,a),this.check()}orthographic(e){const{fovy:n=zb,aspect:i=Hb,focalDistance:r=1,near:s=Ho,far:o=jo}=e;Nu(n);const a=n/2,c=r*Math.tan(a),l=c*i;return this.ortho({left:-l,right:l,bottom:-c,top:c,near:s,far:o})}perspective(e){const{fovy:n=45*Math.PI/180,aspect:i=1,near:r=.1,far:s=500}=e;return Nu(n),kd(this,n,i,r,s),this.check()}determinant(){return Ab(this)}getScale(e=[-0,-0,-0]){return e[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),e[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),e[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),e}getTranslation(e=[-0,-0,-0]){return e[0]=this[12],e[1]=this[13],e[2]=this[14],e}getRotation(e,n){const{rotation:i,scale:r}=Pu(this);if(e=e||new Array(16),n)for(let s=0;s<3;s++)n[s]=r[s];for(let s=0;s<16;s++)e[s]=0;for(let s=0;s<9;s++)e[Math.floor(s/3)*4+s%3]=i[s];return e[15]=1,e}getRotationMatrix3(e,n){const{rotation:i,scale:r}=Pu(this);if(e=e||new Array(9),n)for(let s=0;s<3;s++)n[s]=r[s];for(let s=0;s<9;s++)e[s]=i[s];return e}transpose(){return Tb(this,this),this.check()}invert(){return Dd(this,this),this.check()}multiplyLeft(e){return ur(this,e,this),this.check()}multiplyRight(e){return ur(this,this,e),this.check()}rotateX(e){return Ud(this,this,e),this.check()}rotateY(e){return Ib(this,this,e),this.check()}rotateZ(e){return Vd(this,this,e),this.check()}rotateXYZ(e){return this.rotateX(e[0]).rotateY(e[1]).rotateZ(e[2])}rotateAxis(e,n){return Cb(this,this,e,n),this.check()}scale(e){return $c(this,this,Array.isArray(e)?e:[e,e,e]),this.check()}translate(e){return Ds(this,this,e),this.check()}transform(e,n){return e.length===4?(n=Gd(n||[-0,-0,-0,-0],e,this),Es(n,4),n):this.transformAsPoint(e,n)}transformAsPoint(e,n){const{length:i}=e;let r;switch(i){case 2:r=Jy(n||[-0,-0],e,this);break;case 3:r=Od(n||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return Es(r,e.length),r}transformAsVector(e,n){let i;switch(e.length){case 2:i=Qy(n||[-0,-0],e,this);break;case 3:i=Nd(n||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return Es(i,e.length),i}makeRotationX(e){return this.identity().rotateX(e)}makeTranslation(e,n,i){return this.identity().translate([e,n,i])}}let ss,os;function Wb(){return ss||(ss=new Q([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Object.freeze(ss)),ss}function Kb(){return os||(os=new Q,Object.freeze(os)),os}function Nu(t){if(t>Math.PI*2)throw Error("expected radians")}function qb(t,e,n,i,r,s){const o=2*s/(n-e),a=2*s/(r-i),c=(n+e)/(n-e),l=(r+i)/(r-i),u=-1,f=-1,h=-2*s;return t[0]=o,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=a,t[6]=0,t[7]=0,t[8]=c,t[9]=l,t[10]=u,t[11]=f,t[12]=0,t[13]=0,t[14]=h,t[15]=0,t}function Xb(t){return t[0]=0,t[1]=0,t[2]=0,t[3]=1,t}function zd(t,e,n){n=n*.5;const i=Math.sin(n);return t[0]=i*e[0],t[1]=i*e[1],t[2]=i*e[2],t[3]=Math.cos(n),t}function Bu(t,e,n){const i=e[0],r=e[1],s=e[2],o=e[3],a=n[0],c=n[1],l=n[2],u=n[3];return t[0]=i*u+o*a+r*l-s*c,t[1]=r*u+o*c+s*a-i*l,t[2]=s*u+o*l+i*c-r*a,t[3]=o*u-i*a-r*c-s*l,t}function Yb(t,e,n){n*=.5;const i=e[0],r=e[1],s=e[2],o=e[3],a=Math.sin(n),c=Math.cos(n);return t[0]=i*c+o*a,t[1]=r*c+s*a,t[2]=s*c-r*a,t[3]=o*c-i*a,t}function Zb(t,e,n){n*=.5;const i=e[0],r=e[1],s=e[2],o=e[3],a=Math.sin(n),c=Math.cos(n);return t[0]=i*c-s*a,t[1]=r*c+o*a,t[2]=s*c+i*a,t[3]=o*c-r*a,t}function Jb(t,e,n){n*=.5;const i=e[0],r=e[1],s=e[2],o=e[3],a=Math.sin(n),c=Math.cos(n);return t[0]=i*c+r*a,t[1]=r*c-i*a,t[2]=s*c+o*a,t[3]=o*c-s*a,t}function Qb(t,e){const n=e[0],i=e[1],r=e[2];return t[0]=n,t[1]=i,t[2]=r,t[3]=Math.sqrt(Math.abs(1-n*n-i*i-r*r)),t}function Hd(t,e,n,i){const r=e[0],s=e[1],o=e[2],a=e[3];let c=n[0],l=n[1],u=n[2],f=n[3],h,d,p,m,g;return h=r*c+s*l+o*u+a*f,h<0&&(h=-h,c=-c,l=-l,u=-u,f=-f),1-h>$e?(d=Math.acos(h),g=Math.sin(d),p=Math.sin((1-i)*d)/g,m=Math.sin(i*d)/g):(p=1-i,m=i),t[0]=p*r+m*c,t[1]=p*s+m*l,t[2]=p*o+m*u,t[3]=p*a+m*f,t}function ev(t,e){const n=e[0],i=e[1],r=e[2],s=e[3],o=n*n+i*i+r*r+s*s,a=o?1/o:0;return t[0]=-n*a,t[1]=-i*a,t[2]=-r*a,t[3]=s*a,t}function tv(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t[3]=e[3],t}function nv(t,e){const n=e[0]+e[4]+e[8];let i;if(n>0)i=Math.sqrt(n+1),t[3]=.5*i,i=.5/i,t[0]=(e[5]-e[7])*i,t[1]=(e[6]-e[2])*i,t[2]=(e[1]-e[3])*i;else{let r=0;e[4]>e[0]&&(r=1),e[8]>e[r*3+r]&&(r=2);const s=(r+1)%3,o=(r+2)%3;i=Math.sqrt(e[r*3+r]-e[s*3+s]-e[o*3+o]+1),t[r]=.5*i,i=.5/i,t[3]=(e[s*3+o]-e[o*3+s])*i,t[s]=(e[s*3+r]+e[r*3+s])*i,t[o]=(e[o*3+r]+e[r*3+o])*i}return t}const iv=Db,rv=$d,sv=$b,ov=Gb,av=Ub,cv=Vb,lv=kb,uv=(function(){const t=nb(),e=Iu(1,0,0),n=Iu(0,1,0);return function(i,r,s){const o=Bd(r,s);return o<-.999999?(Ls(t,e,r),pb(t)<1e-6&&Ls(t,n,r),ab(t,t),zd(i,t,Math.PI),i):o>.999999?(i[0]=0,i[1]=0,i[2]=0,i[3]=1,i):(Ls(t,r,s),i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=1+o,lv(i,i))}})();function fv(t,e,n,i){if(e.length!==4||n.length!==4||[...Array.from(e),...Array.from(n),i].some(h=>!Number.isFinite(h)))throw new RangeError("Expected finite quaternions and step");if(e.length!==4||i<0)throw new RangeError("Expected quaternions and a nonnegative step");const r=Math.max(...Array.from(e,Math.abs)),s=Math.max(...Array.from(n,Math.abs));if(!r||!s)throw new RangeError("Zero quaternion");const o=Array.from(e,h=>h/r),a=Array.from(n,h=>h/s),c=Math.hypot(...o),l=Math.hypot(...a);for(let h=0;h<4;h++)o[h]/=c,a[h]/=l;const u=o.reduce((h,d,p)=>h+d*a[p],0),f=2*Math.acos(Math.min(1,Math.abs(u)));if(t.length<4)throw new RangeError("Result buffer is too short");return Hd(t,o,a,f===0?0:Math.min(1,i/f)),t}class hv extends kc{constructor(e=0,n=0,i=0,r=1){super(-0,-0,-0,-0),Array.isArray(e)&&arguments.length===1?this.copy(e):this.set(e,n,i,r)}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}set(e,n,i,r){return this[0]=e,this[1]=n,this[2]=i,this[3]=r,this.check()}fromObject(e){return this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this.check()}fromMatrix3(e){return nv(this,e),this.check()}fromEuler(e){switch(this.identity(),e.order){case"xyz":return this.rotateX(e.x).rotateY(e.y).rotateZ(e.z);case"yxz":return this.rotateY(e.y).rotateX(e.x).rotateZ(e.z);case"zxy":return this.rotateZ(e.z).rotateX(e.x).rotateY(e.y);case"zyx":return this.rotateZ(e.z).rotateY(e.y).rotateX(e.x);case"yzx":return this.rotateY(e.y).rotateZ(e.z).rotateX(e.x);case"xzy":return this.rotateX(e.x).rotateZ(e.z).rotateY(e.y);default:throw new Error("Unknown Euler angle order")}}fromAxisRotation(e,n){return zd(this,e,n),this.check()}rotateTowards(e,n){return fv(this,this,e,n)}identity(){return Xb(this),this.check()}setAxisAngle(e,n){return this.fromAxisRotation(e,n)}get ELEMENTS(){return 4}get x(){return this[0]}set x(e){this[0]=rt(e)}get y(){return this[1]}set y(e){this[1]=rt(e)}get z(){return this[2]}set z(e){this[2]=rt(e)}get w(){return this[3]}set w(e){this[3]=rt(e)}len(){return av(this)}lengthSquared(){return cv(this)}dot(e){return sv(this,e)}rotationTo(e,n){return uv(this,e,n),this.check()}add(e){return iv(this,this,e),this.check()}calculateW(){return Qb(this,this),this.check()}conjugate(){return tv(this,this),this.check()}invert(){return ev(this,this),this.check()}lerp(e,n,i){return i===void 0?this.lerp(this,e,n):(ov(this,e,n,i),this.check())}multiplyRight(e){return Bu(this,this,e),this.check()}multiplyLeft(e){return Bu(this,e,this),this.check()}normalize(){const e=this.len(),n=e>0?1/e:0;return this[0]=this[0]*n,this[1]=this[1]*n,this[2]=this[2]*n,this[3]=this[3]*n,e===0&&(this[3]=1),this.check()}rotateX(e){return Yb(this,this,e),this.check()}rotateY(e){return Zb(this,this,e),this.check()}rotateZ(e){return Jb(this,this,e),this.check()}scale(e){return rv(this,this,e),this.check()}slerp(e,n,i){let r,s,o;return arguments.length===2?(r=this,s=e,o=n):(r=e,s=n,o=i),Hd(this,r,s,o),this.check()}lengthSq(){return this.lengthSquared()}setFromAxisAngle(e,n){return this.setAxisAngle(e,n)}premultiply(e){return this.multiplyLeft(e)}multiply(e){return this.multiplyRight(e)}}function Rs(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function pi(t,e){const n=Gd([],e,t);return $d(n,n,1/n[3]),n}function Va(t,e,n){return t<e?e:t>n?n:t}function dv(t){return Math.log(t)*Math.LOG2E}const pv=Math.log2||dv;function Ln(t,e){if(!t)throw new Error(e||"@math.gl/geospatial/web-mercator: assertion failed.")}const Gt=Math.PI,jd=Gt/4,en=Gt/180,ka=180/Gt,xr=512,Ou=4003e4,Jt=85.051129,Wd=1.5;function mv(t){return Math.pow(2,t)}function ft(t){const[e,n]=t;Ln(Number.isFinite(e)),Ln(Number.isFinite(n)&&n>=-90&&n<=90,"invalid latitude");const i=e*en,r=n*en,s=xr*(i+Gt)/(2*Gt),o=xr*(Gt+Math.log(Math.tan(jd+r*.5)))/(2*Gt);return[s,o]}function jn(t){const[e,n]=t,i=e/xr*(2*Gt)-Gt,r=2*(Math.atan(Math.exp(n/xr*(2*Gt)-Gt))-jd);return[i*ka,r*ka]}function Kd(t){const{latitude:e,longitude:n,highPrecision:i=!1}=t;Ln(Number.isFinite(e)&&Number.isFinite(n));const r=xr,s=Math.cos(e*en),o=r/360,a=o/s,c=r/Ou/s,l={unitsPerMeter:[c,c,c],metersPerUnit:[1/c,1/c,1/c],unitsPerDegree:[o,a,c],degreesPerUnit:[1/o,1/a,1/c]};if(i){const u=en*Math.tan(e*en)/s,f=o*u/2,h=r/Ou*u,d=h/a*c;l.unitsPerDegree2=[0,f,h],l.unitsPerMeter2=[d,0,d]}return l}function gv(t,e){const[n,i,r]=t,[s,o,a]=e,{unitsPerMeter:c,unitsPerMeter2:l}=Kd({longitude:n,latitude:i,highPrecision:!0}),u=ft(t);u[0]+=s*(c[0]+l[0]*o),u[1]+=o*(c[1]+l[1]*o);const f=jn(u),h=(r||0)+(a||0);return Number.isFinite(r)||Number.isFinite(a)?[f[0],f[1],h]:f}function yv(t){const{height:e,pitch:n,bearing:i,altitude:r,scale:s,center:o}=t,a=Rs();Ds(a,a,[0,0,-r]),Ud(a,a,-n*en),Vd(a,a,i*en);const c=s/e;return $c(a,a,[c,c,c]),o&&Ds(a,a,ob([],o)),a}function bv(t){const{width:e,height:n,altitude:i,pitch:r=0,offset:s,center:o,scale:a,nearZMultiplier:c=1,farZMultiplier:l=1}=t;let{fovy:u=Us(Wd)}=t;i!==void 0&&(u=Us(i));const f=u*en,h=r*en,d=qd(u);let p=d;o&&(p+=o[2]*a/Math.cos(h)/n);const m=f*(.5+(s?s[1]:0)/n),g=Math.sin(m)*p/Math.sin(Va(Math.PI/2-h-m,.01,Math.PI-.01)),b=Math.sin(h)*g+p,v=p*10,y=Math.min(b*l,v);return{fov:f,aspect:e/n,focalDistance:d,near:c,far:y}}function vv(t){const{fov:e,aspect:n,near:i,far:r}=bv(t);return kd([],e,n,i,r)}function Us(t){return 2*Math.atan(.5/t)*ka}function qd(t){return .5/Math.tan(.5*t*en)}function _v(t,e){const[n,i,r=0]=t;return Ln(Number.isFinite(n)&&Number.isFinite(i)&&Number.isFinite(r)),pi(e,[n,i,r,1])}function Fu(t,e,n=0){const[i,r,s]=t;if(Ln(Number.isFinite(i)&&Number.isFinite(r),"invalid pixel coordinate"),Number.isFinite(s))return pi(e,[i,r,s,1]);const o=pi(e,[i,r,0,1]),a=pi(e,[i,r,1,1]),c=o[2],l=a[2],u=c===l?0:((n||0)-c)/(l-c);return Pd([],o,a,u)}function xv(t){const{width:e,height:n,bounds:i,minExtent:r=0,maxZoom:s=24,offset:o=[0,0]}=t,[[a,c],[l,u]]=i,f=Sv(t.padding),h=ft([a,Va(u,-Jt,Jt)]),d=ft([l,Va(c,-Jt,Jt)]),p=[Math.max(Math.abs(d[0]-h[0]),r),Math.max(Math.abs(d[1]-h[1]),r)],m=[e-f.left-f.right-Math.abs(o[0])*2,n-f.top-f.bottom-Math.abs(o[1])*2];Ln(m[0]>0&&m[1]>0);const g=m[0]/p[0],b=m[1]/p[1],v=Math.min(s,pv(Math.abs(Math.min(g,b))));Ln(Number.isFinite(v));const y=2**v,_=(f.left-f.right)/2+o[0],x=(f.top-f.bottom)/2+o[1],w=jn([(d[0]+h[0])/2-_/y,(d[1]+h[1])/2+x/y]);return{longitude:w[0],latitude:w[1],zoom:v}}function Sv(t=0){return typeof t=="number"?{top:t,bottom:t,left:t,right:t}:(Ln(Number.isFinite(t.top)&&Number.isFinite(t.bottom)&&Number.isFinite(t.left)&&Number.isFinite(t.right)),t)}const Du=Math.PI/180;function wv(t,e=0){const{width:n,height:i,unproject:r}=t,s={targetZ:e},o=r([0,i],s),a=r([n,i],s);let c,l;const u=t.fovy?.5*t.fovy*Du:Math.atan(.5/t.altitude),f=(90-t.pitch)*Du;return u>f-.01?(c=Uu(t,0,e),l=Uu(t,n,e)):(c=r([0,0],s),l=r([n,0],s)),[o,a,l,c]}function Uu(t,e,n){const{pixelUnprojectionMatrix:i}=t,r=pi(i,[e,0,1,1]),s=pi(i,[e,t.height,1,1]),a=(n*t.distanceScales.unitsPerMeter[2]-r[2])/(s[2]-r[2]),c=Pd([],r,s,a),l=jn(c);return l.push(n),l}let $a=class Ga{constructor(e={width:1,height:1}){this.equals=b=>b instanceof Ga?b.width===this.width&&b.height===this.height&&Ru(b.projectionMatrix,this.projectionMatrix)&&Ru(b.viewMatrix,this.viewMatrix):!1,this.project=(b,v={})=>{const{topLeft:y=!0}=v,_=this.projectPosition(b),x=_v(_,this.pixelProjectionMatrix),[w,T]=x,C=y?T:this.height-T;return b.length===2?[w,C]:[w,C,x[2]]},this.unproject=(b,v={})=>{const{topLeft:y=!0,targetZ:_=void 0}=v,[x,w,T]=b,C=y?w:this.height-w,L=_&&_*this.distanceScales.unitsPerMeter[2],P=Fu([x,C,T],this.pixelUnprojectionMatrix,L),[N,O,B]=this.unprojectPosition(P);return Number.isFinite(T)?[N,O,B]:Number.isFinite(_)?[N,O,_]:[N,O]},this.projectPosition=b=>{const[v,y]=ft(b),_=(b[2]||0)*this.distanceScales.unitsPerMeter[2];return[v,y,_]},this.unprojectPosition=b=>{const[v,y]=jn(b),_=(b[2]||0)*this.distanceScales.metersPerUnit[2];return[v,y,_]};let{width:n,height:i,altitude:r=null,fovy:s=null}=e;const{latitude:o=0,longitude:a=0,zoom:c=0,pitch:l=0,bearing:u=0,position:f=null,nearZMultiplier:h=.02,farZMultiplier:d=1.01}=e;n=n||1,i=i||1,s===null&&r===null?(r=Wd,s=Us(r)):s===null?s=Us(r):r===null&&(r=qd(s));const p=mv(c);r=Math.max(.75,r);const m=Kd({longitude:a,latitude:o}),g=ft([a,o]);g.push(0),f&&rb(g,g,db([],f,m.unitsPerMeter)),this.projectionMatrix=vv({width:n,height:i,scale:p,center:g,pitch:l,fovy:s,nearZMultiplier:h,farZMultiplier:d}),this.viewMatrix=yv({height:i,scale:p,center:g,pitch:l,bearing:u,altitude:r}),this.width=n,this.height=i,this.scale=p,this.latitude=o,this.longitude=a,this.zoom=c,this.pitch=l,this.bearing=u,this.altitude=r,this.fovy=s,this.center=g,this.meterOffset=f||[0,0,0],this.distanceScales=m,this._initMatrices(),Object.freeze(this)}_initMatrices(){const{width:e,height:n,projectionMatrix:i,viewMatrix:r}=this,s=Rs();ur(s,s,i),ur(s,s,r),this.viewProjectionMatrix=s;const o=Rs();$c(o,o,[e/2,-n/2,1]),Ds(o,o,[1,-1,0]),ur(o,o,s);const a=Dd(Rs(),o);if(!a)throw new Error("Pixel project matrix not invertible");this.pixelProjectionMatrix=o,this.pixelUnprojectionMatrix=a}projectFlat(e){return ft(e)}unprojectFlat(e){return jn(e)}getMapCenterByLngLatPosition({lngLat:e,pos:n}){const i=Fu(n,this.pixelUnprojectionMatrix),r=ft(e),s=Cu([],r,Yy([],i)),o=Cu([],this.center,s);return jn(o)}fitBounds(e,n={}){const{width:i,height:r}=this,{longitude:s,latitude:o,zoom:a}=xv(Object.assign({width:i,height:r,bounds:e},n));return new Ga({width:i,height:r,longitude:s,latitude:o,zoom:a})}getBounds(e){const n=this.getBoundingRegion(e),i=Math.min(...n.map(a=>a[0])),r=Math.max(...n.map(a=>a[0])),s=Math.min(...n.map(a=>a[1])),o=Math.max(...n.map(a=>a[1]));return[[i,s],[r,o]]}getBoundingRegion(e={}){return wv(this,e.z||0)}};const Vu=512,as=85.05112878;class sn{constructor(e,n,i,r=1,s=!0,o){this.wrapLongitude=s,this.camera=e,this.width=n,this.height=i,this.dpr=r,this.viewport=new $a({width:n,height:i,longitude:e.longitude,latitude:Math.max(-as,Math.min(as,e.latitude)),zoom:e.zoom+Math.log2(r),bearing:e.bearing,pitch:e.pitch,fovy:o})}get worldSize(){return Vu*2**this.camera.zoom*this.dpr}get centerPixels(){const[e,n]=this.viewport.center;return[e*2**this.camera.zoom*this.dpr,(Vu-n)*2**this.camera.zoom*this.dpr]}get bearing(){return this.camera.bearing}get zoom(){return this.camera.zoom}get pitch(){return this.camera.pitch}get viewProjectionMatrix(){return this.viewport.viewProjectionMatrix}terrainViewProjectionMatrix(){const{longitude:e,latitude:n,zoom:i,bearing:r,pitch:s,fovy:o}=this.viewport;return new $a({width:this.width,height:this.height,longitude:e,latitude:n,zoom:i,bearing:r,pitch:s,fovy:o,farZMultiplier:10}).viewProjectionMatrix}get centerWorld(){return this.viewport.center}get unitsPerMeter(){return this.viewport.distanceScales.unitsPerMeter[2]}project(e,n=0){const i=this.wrapLongitude?e[0]-Math.round((e[0]-this.camera.longitude)/360)*360:e[0],[r,s]=this.viewport.project([i,Math.max(-as,Math.min(as,e[1])),n]);return[r,s]}unproject(e){const[n,i]=this.viewport.unproject(e,{targetZ:0});return[n,i]}}function Cn([t,e]){const n=t*Math.PI/180,i=e*Math.PI/180;return[Math.cos(i)*Math.cos(n),Math.cos(i)*Math.sin(n),Math.sin(i)]}function za(t,e,n,i){const[r,s]=t.transformAsPoint(e);return[(r+1)*n/2,(1-s)*i/2]}function Ha(t,[e,n],i,r,s){return Array.from(t.transformAsPoint([2*e/r-1,1-2*n/s,i]))}function Mv([t,e],n,i,r){let[s,o]=n;const a=Math.max(1e-8,.01/2**r);for(let c=0;c<8;c++){const[l,u]=i([s,o]),f=t-l,h=e-u;if(Math.hypot(f,h)<.01)return[s,o];const[d,p]=i([s+a,o]),[m,g]=i([s,o+a]),b=(d-l)*(g-u)-(m-l)*(p-u);if(!Number.isFinite(b)||Math.abs(b)<1e-12)break;s+=a*((g-u)*f-(m-l)*h)/b,o+=a*((d-l)*h-(p-u)*f)/b}return[NaN,NaN]}class Tv{constructor(e,n,i,r,s){this.width=n,this.height=i,this.dpr=r,this.metersPerUnit=s,this.projection="cartesian",this.unitsPerMeter=1/(s??1),this.zoom=e.zoom,this.centerWorld=[e.longitude,e.latitude,0];const o=2**e.zoom*r;this.viewProjectionMatrix=new Q().scale([2*o/n,2*o/i,-1/1e7]).rotateX(-e.pitch*Math.PI/180).rotateZ(e.bearing*Math.PI/180).translate([-e.longitude,-e.latitude,0]),this.inverse=this.viewProjectionMatrix.clone().invert()}project(e,n=0){return za(this.viewProjectionMatrix,[...e,n*this.unitsPerMeter],this.width,this.height)}unproject(e){const n=Ha(this.inverse,e,0,this.width,this.height),i=Ha(this.inverse,e,1,this.width,this.height),r=-n[2]/(i[2]-n[2]);return[n[0]+(i[0]-n[0])*r,n[1]+(i[1]-n[1])*r]}}const Xd=.45;class Ft{constructor(e,n,i,r,s,o=0,a=!1){this.width=n,this.height=i,this.dpr=r,this.mercator=s,this.mercatorWeight=o,this.isFlying=a,this.projection="globe",this.unitsPerMeter=1/63710088e-1,this.zoom=e.zoom,this.radius=Math.min(n,i)*Xd*2**e.zoom;const c=e.longitude*Math.PI/180,l=e.latitude*Math.PI/180,u=Math.cos(c),f=Math.sin(c),h=Math.cos(l),d=Math.sin(l),p=new Q().rotateX(-e.pitch*Math.PI/180).rotateZ(e.bearing*Math.PI/180).multiplyRight([-f,-u*d,u*h,0,u,-f*d,f*h,0,0,h,d,0,0,0,-1,1]);this.normal=[p[2],p[6],p[10]],p[14]=0,this.viewProjectionMatrix=new Q().translate([0,0,1]).scale([2*this.radius/n,2*this.radius/i,-1]).multiplyRight(p),this.inverse=this.viewProjectionMatrix.clone().invert(),this.centerWorld=Cn([e.longitude,e.latitude])}get centerPixel(){return za(this.viewProjectionMatrix,[0,0,0],this.width,this.height)}project(e,n=0){const[i,r]=this.projectGlobe(e,n);if(!this.mercator)return[i,r];const[s,o]=this.mercator.project(e,n);return[i+(s-i)*this.mercatorWeight,r+(o-r)*this.mercatorWeight]}projectGlobe(e,n=0){const[i,r,s]=Cn(e),o=1+n*this.unitsPerMeter;return za(this.viewProjectionMatrix,[i*o,r*o,s*o],this.width,this.height)}projectDepth(e,n=0){const[i,r,s]=Cn(e);return 1-(1+n*this.unitsPerMeter)*(i*this.normal[0]+r*this.normal[1]+s*this.normal[2])}unproject(e){const n=this.unprojectGlobe(e);if(!this.mercator)return n;const i=this.mercatorWeight>=.5||!n.every(Number.isFinite)?this.mercator.unproject(e):n;if(!i.every(Number.isFinite))return[NaN,NaN];const r=Mv(e,i,s=>this.project(s),this.zoom);return this.projectDepth(r)<=1?r:[NaN,NaN]}unprojectGlobe(e){const[n,i,r]=Ha(this.inverse,e,1,this.width,this.height),s=1-(n*n+i*i+r*r);if(s<-1e-12)return[NaN,NaN];const o=Math.sqrt(Math.max(0,s)),a=Math.atan2(i+o*this.normal[1],n+o*this.normal[0]),c=Math.asin(Math.max(-1,Math.min(1,r+o*this.normal[2])));return[a*180/Math.PI,c*180/Math.PI]}}const Wo=globalThis,ku=globalThis.process||{},NR=globalThis.navigator||{};function Av(t){if(typeof window<"u"&&window.process?.type==="renderer"||typeof process<"u"&&process.versions?.electron)return!0;const n=typeof navigator<"u"&&navigator.userAgent;return!!(n&&n.indexOf("Electron")>=0)}function fo(){return!(typeof process=="object"&&String(process)==="[object process]"&&!process?.browser)||Av()}const Yd="5.0.0";function Gc(t,e){if(!t)throw new Error("Assertion failed")}function Zd(t){if(!t)return 0;let e;switch(typeof t){case"number":e=t;break;case"object":e=t.logLevel||t.priority||0;break;default:return 0}return Gc(Number.isFinite(e)&&e>=0),e}function Cv(t){const{logLevel:e,message:n}=t;t.logLevel=Zd(e);const i=t.args?Array.from(t.args):[];for(;i.length&&i.shift()!==n;);switch(typeof e){case"string":case"function":n!==void 0&&i.unshift(n),t.message=e;break;case"object":Object.assign(t,e);break}typeof t.message=="function"&&(t.message=t.message());const r=typeof t.message;return Gc(r==="string"||r==="object"),Object.assign(t,{args:i},t.opts)}const fi=()=>{};class Iv{constructor({level:e=0}={}){this.userData={},this._onceCache=new Set,this._level=e}set level(e){this.setLevel(e)}get level(){return this.getLevel()}setLevel(e){return this._level=e,this}getLevel(){return this._level}warn(e,...n){return this._log("warn",0,e,n,{once:!0})}error(e,...n){return this._log("error",0,e,n)}log(e,n,...i){return this._log("log",e,n,i)}info(e,n,...i){return this._log("info",e,n,i)}once(e,n,...i){return this._log("once",e,n,i,{once:!0})}_log(e,n,i,r,s={}){const o=Cv({logLevel:n,message:i,args:this._buildArgs(n,i,r),opts:s});return this._createLogFunction(e,o,s)}_buildArgs(e,n,i){return[e,n,...i]}_createLogFunction(e,n,i){if(!this._shouldLog(n.logLevel))return fi;const r=this._getOnceTag(i.tag??n.tag??n.message);if((i.once||n.once)&&r!==void 0){if(this._onceCache.has(r))return fi;this._onceCache.add(r)}return this._emit(e,n)}_shouldLog(e){return this.getLevel()>=Zd(e)}_getOnceTag(e){if(e!==void 0)try{return typeof e=="string"?e:String(e)}catch{return}}}function Ev(t){try{const e=window[t],n="__storage_test__";return e.setItem(n,n),e.removeItem(n),e}catch{return null}}class Lv{constructor(e,n,i="sessionStorage"){this.storage=Ev(i),this.id=e,this.config=n,this._loadConfiguration()}getConfiguration(){return this.config}setConfiguration(e){if(Object.assign(this.config,e),this.storage){const n=JSON.stringify(this.config);this.storage.setItem(this.id,n)}}_loadConfiguration(){let e={};if(this.storage){const n=this.storage.getItem(this.id);e=n?JSON.parse(n):{}}return Object.assign(this.config,e),this}}function Rv(t){let e;return t<10?e=`${t.toFixed(2)}ms`:t<100?e=`${t.toFixed(1)}ms`:t<1e3?e=`${t.toFixed(0)}ms`:e=`${(t/1e3).toFixed(2)}s`,e}function Pv(t,e=8){const n=Math.max(e-t.length,0);return`${" ".repeat(n)}${t}`}var Vs;(function(t){t[t.BLACK=30]="BLACK",t[t.RED=31]="RED",t[t.GREEN=32]="GREEN",t[t.YELLOW=33]="YELLOW",t[t.BLUE=34]="BLUE",t[t.MAGENTA=35]="MAGENTA",t[t.CYAN=36]="CYAN",t[t.WHITE=37]="WHITE",t[t.BRIGHT_BLACK=90]="BRIGHT_BLACK",t[t.BRIGHT_RED=91]="BRIGHT_RED",t[t.BRIGHT_GREEN=92]="BRIGHT_GREEN",t[t.BRIGHT_YELLOW=93]="BRIGHT_YELLOW",t[t.BRIGHT_BLUE=94]="BRIGHT_BLUE",t[t.BRIGHT_MAGENTA=95]="BRIGHT_MAGENTA",t[t.BRIGHT_CYAN=96]="BRIGHT_CYAN",t[t.BRIGHT_WHITE=97]="BRIGHT_WHITE"})(Vs||(Vs={}));const Nv=10;function $u(t){return typeof t!="string"?t:(t=t.toUpperCase(),Vs[t]||Vs.WHITE)}function Bv(t,e,n){return!fo&&typeof t=="string"&&(e&&(t=`\x1B[${$u(e)}m${t}\x1B[39m`),n&&(t=`\x1B[${$u(n)+Nv}m${t}\x1B[49m`)),t}function Ov(t,e=["constructor"]){const n=Object.getPrototypeOf(t),i=Object.getOwnPropertyNames(n),r=t;for(const s of i){const o=r[s];typeof o=="function"&&(e.find(a=>s===a)||(r[s]=o.bind(t)))}}class Jd{getHighResolutionTimer(){let e;if(fo()&&Wo.performance)e=Wo?.performance?.now?.();else if("hrtime"in ku){const n=ku?.hrtime?.();e=n[0]*1e3+n[1]/1e6}else e=Date.now();return e}getMemoryUsageMB(){const n=Wo?.performance?.memory?.usedJSHeapSize;return n==null?null:Math.trunc(n/1024/1024)}}const Tn=new Jd;globalThis.Probe=Jd;globalThis.probe=Tn;const ti={debug:fo()&&console.debug||console.log,log:console.log,info:console.info,warn:console.warn,error:console.error},Ko={enabled:!0,level:0};class zc extends Iv{constructor({id:e}={id:""}){super({level:0}),this.VERSION=Yd,this._startTs=Tn.getHighResolutionTimer(),this._deltaTs=Tn.getHighResolutionTimer(),this.userData={},this.LOG_THROTTLE_TIMEOUT=0,this.id=e,this.userData={},this._storage=new Lv(`__probe-${this.id}__`,{[this.id]:Ko}),this.timeStamp(`${this.id} started`),Ov(this),Object.seal(this)}isEnabled(){return this._getConfiguration().enabled}getLevel(){return this._getConfiguration().level}getTotal(){return Number((Tn.getHighResolutionTimer()-this._startTs).toPrecision(10))}getDelta(){return Number((Tn.getHighResolutionTimer()-this._deltaTs).toPrecision(10))}set priority(e){this.level=e}get priority(){return this.level}getPriority(){return this.level}enable(e=!0){return this._updateConfiguration({enabled:e}),this}setLevel(e){return this._updateConfiguration({level:e}),this}get(e){return this._getConfiguration()[e]}set(e,n){this._updateConfiguration({[e]:n})}settings(){console.table?console.table(this._storage.config):console.log(this._storage.config)}assert(e,n){if(!e)throw new Error(n||"Assertion failed")}warn(e,...n){return this._log("warn",0,e,n,{method:ti.warn,once:!0})}error(e,...n){return this._log("error",0,e,n,{method:ti.error})}deprecated(e,n){return this.warn(`\`${e}\` is deprecated and will be removed in a later version. Use \`${n}\` instead`)}removed(e,n){return this.error(`\`${e}\` has been removed. Use \`${n}\` instead`)}probe(e,n,...i){const r=Tn.getMemoryUsageMB();if(r!==null){const s=`${r}MB `;typeof n=="function"?n=()=>`${s}${n()}`:typeof n=="string"&&(n=`${s}${n}`)}return this._log("log",e,n,i,{method:ti.log,time:!0,once:!0})}log(e,n,...i){return this._log("log",e,n,i,{method:ti.debug})}info(e,n,...i){return this._log("info",e,n,i,{method:console.info})}once(e,n,...i){return this._log("once",e,n,i,{method:ti.debug||ti.info,once:!0})}table(e,n,i){return n?this._log("table",e,n,i&&[i]||[],{method:console.table||fi,tag:Dv(n)}):fi}time(e,n){return this._log("time",e,n,[],{method:console.time?console.time:console.info})}timeEnd(e,n){return this._log("time",e,n,[],{method:console.timeEnd?console.timeEnd:console.info})}timeStamp(e,n){return this._log("time",e,n,[],{method:console.timeStamp||fi})}group(e,n,i={collapsed:!1}){const r=(i.collapsed?console.groupCollapsed:console.group)||console.info;return this._log("group",e,n,[],{method:r})}groupCollapsed(e,n,i={}){return this.group(e,n,Object.assign({},i,{collapsed:!0}))}groupEnd(e){return this._log("groupEnd",e,"",[],{method:console.groupEnd||fi})}withGroup(e,n,i){this.group(e,n)();try{i()}finally{this.groupEnd(e)()}}trace(){console.trace&&console.trace()}_shouldLog(e){return this.isEnabled()&&super._shouldLog(e)}_emit(e,n){const i=n.method;Gc(i),n.total=this.getTotal(),n.delta=this.getDelta(),this._deltaTs=Tn.getHighResolutionTimer();const r=Fv(this.id,n.message,n);return i.bind(console,r,...n.args)}_getConfiguration(){return this._storage.config[this.id]||this._updateConfiguration(Ko),this._storage.config[this.id]}_updateConfiguration(e){const n=this._storage.config[this.id]||{...Ko};this._storage.setConfiguration({[this.id]:{...n,...e}})}}zc.VERSION=Yd;function Fv(t,e,n){if(typeof e=="string"){const i=n.time?Pv(Rv(n.total)):"";e=n.time?`${t}: ${i}  ${e}`:`${t}: ${e}`,e=Bv(e,n.color,n.background)}return e}function Dv(t){for(const e in t)for(const n in t[e])return n||"untitled";return"empty"}globalThis.probe||(globalThis.probe=Tn);new zc({id:"@probe.gl/log"});const D=new zc({id:"luma.gl"}),Qd={id:null,powerPreference:"default",failIfMajorPerformanceCaveat:!1,featureLevel:void 0,optionalFeatures:[],requiredFeatures:[],xrCompatible:!1,requiredLimits:void 0,createCanvasContext:void 0,webgl:{},onError:(t,e)=>{},onResize:(t,e)=>{const[n,i]=t.getDevicePixelSize();D.log(1,`${t} resized => ${n}x${i}px`)()},onPositionChange:(t,e)=>{const[n,i]=t.getPosition();D.log(1,`${t} repositioned => ${n},${i}`)()},onVisibilityChange:t=>D.log(1,`${t} Visibility changed ${t.isVisible}`)(),onDevicePixelRatioChange:(t,e)=>D.log(1,`${t} DPR changed ${e.oldRatio} => ${t.devicePixelRatio}`)(),debug:Vv(),debugShaders:D.get("debug-shaders")||void 0,debugFramebuffers:!!D.get("debug-framebuffers"),debugFactories:!!D.get("debug-factories"),debugWebGL:!!D.get("debug-webgl"),debugSpectorJS:void 0,debugSpectorJSUrl:void 0,ownsHandle:void 0,_reuseDevices:!1,_cacheShaders:!0,_destroyShaders:!1,_cachePipelines:!0,_sharePipelines:!0,_destroyPipelines:!1,_initializeFeatures:!0,_disabledFeatures:{"compilation-status-async-webgl":!0},_handle:void 0};function Uv(t,e,n){return n&&new URLSearchParams(n).has("debug")?!0:t!=null?!!t:e!==void 0?e!=="production":!1}function Vv(){return Uv(D.get("debug"),$v(),kv())}function kv(){return typeof location>"u"?void 0:location.search}function $v(){const t=globalThis.process;if(t?.env)return t.env.NODE_ENV}const Gv="LUMA_WEBGPU_ADAPTER_UNAVAILABLE",zv="LUMA_WEBGPU_STARTUP_LOSS";class Hv{get pageLoaded(){return Kv()}}const jv=fo()&&typeof document<"u",Wv=()=>jv&&document.readyState==="complete";let cs=null;function Kv(){return cs||(Wv()||typeof window>"u"?cs=Promise.resolve():cs=new Promise(t=>window.addEventListener("load",()=>t()))),cs}function Gu(){let t;if(typeof window<"u"&&window.performance)t=window.performance.now();else if(typeof process<"u"&&process.hrtime){const e=process.hrtime();t=e[0]*1e3+e[1]/1e6}else t=Date.now();return t}class zu{constructor(e,n){this.sampleSize=1,this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this.name=e,this.type=n,this.reset()}reset(){return this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this}setSampleSize(e){return this.sampleSize=e,this}incrementCount(){return this.addCount(1),this}decrementCount(){return this.subtractCount(1),this}addCount(e){return this._count+=e,this._samples++,this._checkSampling(),this}subtractCount(e){return this._count-=e,this._samples++,this._checkSampling(),this}addTime(e){return this._time+=e,this.lastTiming=e,this._samples++,this._checkSampling(),this}timeStart(){return this._startTime=Gu(),this._timerPending=!0,this}timeEnd(){return this._timerPending?(this.addTime(Gu()-this._startTime),this._timerPending=!1,this._checkSampling(),this):this}getSampleAverageCount(){return this.sampleSize>0?this.lastSampleCount/this.sampleSize:0}getSampleAverageTime(){return this.sampleSize>0?this.lastSampleTime/this.sampleSize:0}getSampleHz(){return this.lastSampleTime>0?this.sampleSize/(this.lastSampleTime/1e3):0}getAverageCount(){return this.samples>0?this.count/this.samples:0}getAverageTime(){return this.samples>0?this.time/this.samples:0}getHz(){return this.time>0?this.samples/(this.time/1e3):0}_checkSampling(){this._samples===this.sampleSize&&(this.lastSampleTime=this._time,this.lastSampleCount=this._count,this.count+=this._count,this.time+=this._time,this.samples+=this._samples,this._time=0,this._count=0,this._samples=0)}}class qv{constructor(e){this.stats={},this.id=e.id,this.stats={},this._initializeStats(e.stats),Object.seal(this)}get(e,n="count"){return this._getOrCreate({name:e,type:n})}get size(){return Object.keys(this.stats).length}reset(){for(const e of Object.values(this.stats))e.reset();return this}forEach(e){for(const n of Object.values(this.stats))e(n)}getTable(){const e={};return this.forEach(n=>{e[n.name]={time:n.time||0,count:n.count||0,average:n.getAverageTime()||0,hz:n.getHz()||0}}),e}_initializeStats(e=[]){e.forEach(n=>this._getOrCreate(n))}_getOrCreate(e){const{name:n,type:i}=e;let r=this.stats[n];return r||(e instanceof zu?r=e:r=new zu(n,i),this.stats[n]=r),r}}const Xv="GPU Time and Memory",Yv=["Adapter","GPU","GPU Type","GPU Backend","Frame Rate","CPU Time","GPU Time","GPU Memory","Buffer Memory","Texture Memory","External Buffer Memory","External Texture Memory","Swap Chain Texture"],Hu=new WeakMap,ju=new WeakMap;class Zv{stats=new Map;getStats(e){return this.get(e)}get(e){this.stats.has(e)||this.stats.set(e,new qv({id:e}));const n=this.stats.get(e);return e===Xv&&Jv(n,Yv),n}}const ep=new Zv;function Jv(t,e){const n=t.stats;let i=!1;for(const c of e)n[c]||(t.get(c),i=!0);const r=Object.keys(n).length,s=Hu.get(t);if(!i&&s?.orderedStatNames===e&&s.statCount===r)return;const o={};let a=ju.get(e);a||(a=new Set(e),ju.set(e,a));for(const c of e)n[c]&&(o[c]=n[c]);for(const[c,l]of Object.entries(n))a.has(c)||(o[c]=l);for(const c of Object.keys(n))delete n[c];Object.assign(n,o),Hu.set(t,{orderedStatNames:e,statCount:r})}const Qv="set luma.log.level=1 (or higher) to trace rendering",Wu="No matching device found. Ensure `@luma.gl/core/webgl` and/or `@luma.gl/core/webgpu` modules are imported.";class ks{static defaultProps={...Qd,type:"best-available",adapters:void 0,waitForPageLoad:!0};stats=ep;log=D;VERSION="10.0.6";spector;preregisteredAdapters=new Map;constructor(){if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw D.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),D.error("'yarn why @luma.gl/core' can help identify the source of the conflict")(),new Error("luma.gl - multiple versions detected: see console log");D.error("This version of luma.gl has already been initialized")()}D.log(1,`${this.VERSION} - ${Qv}`)(),globalThis.luma=this}async createDevice(e={}){const n={...ks.defaultProps,...e};try{const i=this.selectAdapter(n.type,n.adapters);if(!i)throw new Error(Wu);return n.waitForPageLoad&&await i.pageLoaded,await i.create(n).catch(r=>{if(n.type==="best-available"&&i.type==="webgpu"&&(r?.code===Gv||r?.code===zv&&!Object.keys(n.requiredLimits??{}).length)){const s=this.selectAdapter("webgl",n.adapters);if(s?.isSupported())return s.create(n)}throw r})}catch(i){throw n.debug&&e_(i),i}}async attachDevice(e,n){const i=this._getTypeFromHandle(e,n.adapters),r=i&&this.selectAdapter(i,n.adapters);if(!r)throw new Error(Wu);return await r?.attach?.(e,n)}registerAdapters(e){for(const n of e)this.preregisteredAdapters.set(n.type,n)}getSupportedAdapters(e=[]){const n=this._getAdapterMap(e);return Array.from(n).map(([,i])=>i).filter(i=>i.isSupported?.()).map(i=>i.type)}getBestAvailableAdapterType(e=[]){const n=["webgpu","webgl","null"],i=this._getAdapterMap(e);for(const r of n)if(i.get(r)?.isSupported?.())return r;return null}selectAdapter(e,n=[]){let i=e;e==="best-available"&&(i=this.getBestAvailableAdapterType(n));const r=this._getAdapterMap(n);return i&&r.get(i)||null}enforceWebGL2(e=!0,n=[]){const r=this._getAdapterMap(n).get("webgl");r||D.warn("enforceWebGL2: webgl adapter not found")(),r?.enforceWebGL2?.(e)}setDefaultDeviceProps(e){Object.assign(ks.defaultProps,e)}_getAdapterMap(e=[]){const n=new Map(this.preregisteredAdapters);for(const i of e)n.set(i.type,i);return n}_getTypeFromHandle(e,n=[]){return e instanceof WebGL2RenderingContext?"webgl":typeof GPUDevice<"u"&&e instanceof GPUDevice||e?.queue?"webgpu":e===null?"null":(e instanceof WebGLRenderingContext?D.warn("WebGL1 is not supported",e)():D.warn("Unknown handle type",e)(),null)}}function e_(t){typeof alert>"u"||alert(t instanceof Error?t.message:String(t))}const t_=new ks,tp=Symbol.dispose??Symbol(),n_=Symbol.asyncDispose??Symbol(),qo={};function ho(t="id"){qo[t]=qo[t]||1;const e=qo[t]++;return`${t}-${e}`}function $(t,e){if(!t){const n=new Error(e??"luma.gl assertion failed.");throw Error.captureStackTrace?.(n,$),n}}function BR(t,e){return $(t,e),t}class dt{_owner;_ownedResources=new Set;_state="live";constructor(e={}){e.owner!==void 0&&this.transferOwnershipTo(e.owner)}get owner(){return this._owner}_initializeOwner(e){if(e!==void 0)try{this.transferOwnershipTo(e)}catch(n){throw this.destroy(),n}return this}get ownedResources(){return Array.from(this._ownedResources)}get destroyed(){return this._state==="destroyed"}adopt(e){return $(!e.destroyed),e.owner===void 0&&e.transferOwnershipTo(this),e}takeOwnershipOf(e){return e.transferOwnershipTo(this),e}releaseOwnershipOf(e){return $(e.owner===this),e.transferOwnershipTo(null),e}destroyResourceIfOwned(e){e.owner===this&&e.destroy()}transferOwnershipTo(e){$(this._state==="live"),$(!this._owner||this._owner.canChangeOwnership()),$(!e||e.canChangeOwnership());for(let n=e;n;n=n._owner)$(n!==this);return e!==this._owner&&(this._owner?._ownedResources.delete(this),this._owner=e,e?._ownedResources.add(this)),this}[tp](){this.destroy()}destroy(){if(this._state!=="live")return;this._state="destroying",this._owner?._ownedResources.delete(this),this._owner=null;const e=[];try{try{this.onBeforeDestroy()}catch(n){e.push(n)}this.destroyChildren(e);try{this.onDestroy()}catch(n){e.push(n)}}finally{this._state="destroyed"}if(e.length)throw new AggregateError(e,"Resource cleanup failed")}onBeforeDestroy(){}onDestroy(){}canChangeOwnership(){return this._state==="live"}destroyChildren(e){try{for(const n of this._ownedResources)try{n.destroy()}catch(i){e.push(i)}}finally{this._ownedResources.clear()}}}const i_="cpu-hotspot-profiler",Ku="GPU Resource Counts",qu="Resource Counts",Xu="GPU Time and Memory",r_=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],s_=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","SharedRenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],o_=r_.flatMap(t=>[`${t} Created`,`${t} Active`]),a_=s_.flatMap(t=>[`${t} Created`,`${t} Active`]),Yu=new WeakMap,Zu=new WeakMap;class ot extends dt{static defaultProps={id:"undefined",handle:void 0,_isHandleBorrowed:!1,userData:void 0};toString(){return`${this[Symbol.toStringTag]||this.constructor.name}:"${this.id}"`}toJSON(){return this.toString()}id;props;userData={};_device;allocatedBytes=0;allocatedBytesName=null;get ownsHandle(){return(this.props.handle===void 0||this.props.handle===null)&&!this.isHandleBorrowed}get isHandleBorrowed(){return!!this.props._isHandleBorrowed}constructor(e,n,i){if(super(),!e)throw new Error("no device");this._device=e,this.props=c_(n,i);const r=this.props.id!=="undefined"?this.props.id:ho(this[Symbol.toStringTag]);this.props.id=r,this.id=r,this.userData=this.props.userData||{},this.addStats()}getProps(){return this.props}destroyHandle(){}onDestroy(){try{this.destroyHandle()}finally{this.trackDeallocatedMemory(),this.removeStats()}}removeStats(){const e=ar(this._device),n=e?wn():0,i=[this._device.statsManager.getStats(Ku),this._device.statsManager.getStats(qu)],r=Qu(this._device);for(const o of i)Ju(o,r);const s=this.getStatsName();for(const o of i)o.get("Resources Active").decrementCount(),o.get(`${s}s Active`).decrementCount();e&&(e.statsBookkeepingCalls=(e.statsBookkeepingCalls||0)+1,e.statsBookkeepingTimeMs=(e.statsBookkeepingTimeMs||0)+(wn()-n))}trackAllocatedMemory(e,n=this.getStatsName()){const i=ar(this._device),r=i?wn():0,s=this._device.statsManager.getStats(Xu);this.allocatedBytes>0&&this.allocatedBytesName&&(s.get("GPU Memory").subtractCount(this.allocatedBytes),s.get(`${this.allocatedBytesName} Memory`).subtractCount(this.allocatedBytes)),s.get("GPU Memory").addCount(e),s.get(`${n} Memory`).addCount(e),i&&(i.statsBookkeepingCalls=(i.statsBookkeepingCalls||0)+1,i.statsBookkeepingTimeMs=(i.statsBookkeepingTimeMs||0)+(wn()-r)),this.allocatedBytes=e,this.allocatedBytesName=n}trackReferencedMemory(e,n=this.getStatsName()){this.trackAllocatedMemory(e,`External ${n}`)}trackDeallocatedMemory(e=this.getStatsName()){if(this.allocatedBytes===0){this.allocatedBytesName=null;return}const n=ar(this._device),i=n?wn():0,r=this._device.statsManager.getStats(Xu);r.get("GPU Memory").subtractCount(this.allocatedBytes),r.get(`${this.allocatedBytesName||e} Memory`).subtractCount(this.allocatedBytes),n&&(n.statsBookkeepingCalls=(n.statsBookkeepingCalls||0)+1,n.statsBookkeepingTimeMs=(n.statsBookkeepingTimeMs||0)+(wn()-i)),this.allocatedBytes=0,this.allocatedBytesName=null}trackDeallocatedReferencedMemory(e=this.getStatsName()){this.trackDeallocatedMemory(`Referenced ${e}`)}addStats(){const e=this.getStatsName(),n=ar(this._device),i=n?wn():0,r=[this._device.statsManager.getStats(Ku),this._device.statsManager.getStats(qu)],s=Qu(this._device);for(const o of r)Ju(o,s);for(const o of r)o.get("Resources Created").incrementCount(),o.get("Resources Active").incrementCount(),o.get(`${e}s Created`).incrementCount(),o.get(`${e}s Active`).incrementCount();n&&(n.statsBookkeepingCalls=(n.statsBookkeepingCalls||0)+1,n.statsBookkeepingTimeMs=(n.statsBookkeepingTimeMs||0)+(wn()-i)),l_(this._device,e)}getStatsName(){return u_(this)}}function c_(t,e){const n={...e};for(const i in t)t[i]!==void 0&&(n[i]=t[i]);return n}function Ju(t,e){const n=t.stats;let i=!1;for(const c of e)n[c]||(t.get(c),i=!0);const r=Object.keys(n).length,s=Yu.get(t);if(!i&&s?.orderedStatNames===e&&s.statCount===r)return;const o={};let a=Zu.get(e);a||(a=new Set(e),Zu.set(e,a));for(const c of e)n[c]&&(o[c]=n[c]);for(const[c,l]of Object.entries(n))a.has(c)||(o[c]=l);for(const c of Object.keys(n))delete n[c];Object.assign(n,o),Yu.set(t,{orderedStatNames:e,statCount:r})}function Qu(t){return t.type==="webgl"?a_:o_}function ar(t){const e=t.userData[i_];return e?.enabled?e:null}function wn(){return globalThis.performance?.now?.()??Date.now()}function l_(t,e){const n=ar(t);if(!(!n||!n.activeDefaultFramebufferAcquireDepth))switch(n.transientCanvasResourceCreates=(n.transientCanvasResourceCreates||0)+1,e){case"Texture":n.transientCanvasTextureCreates=(n.transientCanvasTextureCreates||0)+1;break;case"TextureView":n.transientCanvasTextureViewCreates=(n.transientCanvasTextureViewCreates||0)+1;break;case"Sampler":n.transientCanvasSamplerCreates=(n.transientCanvasSamplerCreates||0)+1;break;case"Framebuffer":n.transientCanvasFramebufferCreates=(n.transientCanvasFramebufferCreates||0)+1;break}}function u_(t){let e=Object.getPrototypeOf(t);for(;e;){const n=Object.getPrototypeOf(e);if(!n||n===ot.prototype)return f_(e)||t[Symbol.toStringTag]||t.constructor.name;e=n}return t[Symbol.toStringTag]||t.constructor.name}function f_(t){const e=Object.getOwnPropertyDescriptor(t,Symbol.toStringTag);return typeof e?.get=="function"?e.get.call(t):typeof e?.value=="string"?e.value:null}class H extends ot{static INDEX=16;static VERTEX=32;static UNIFORM=64;static STORAGE=128;static INDIRECT=256;static QUERY_RESOLVE=512;static MAP_READ=1;static MAP_WRITE=2;static COPY_SRC=4;static COPY_DST=8;get[Symbol.toStringTag](){return"Buffer"}usage;indexType;updateTimestamp;constructor(e,n){const i={...n};(n.usage||0)&H.INDEX&&!n.indexType&&(n.data instanceof Uint32Array?i.indexType="uint32":n.data instanceof Uint16Array?i.indexType="uint16":n.data instanceof Uint8Array&&(i.indexType="uint8")),delete i.data,super(e,i,H.defaultProps),this.usage=i.usage||0,this.indexType=i.indexType,this.updateTimestamp=e.incrementTimestamp()}delete(){return this.destroy(),this}clone(e){return this.device.createBuffer({...this.props,...e})}static DEBUG_DATA_MAX_LENGTH=32;debugData=new ArrayBuffer(0);_setDebugData(e,n,i){if(!this.device.props.debug)return;let r=null,s;ArrayBuffer.isView(e)?(r=e,s=e.buffer):s=e;const o=Math.min(e?e.byteLength:i,H.DEBUG_DATA_MAX_LENGTH);if(s===null)this.debugData=new ArrayBuffer(o);else{const a=Math.min(r?.byteOffset||0,s.byteLength),c=Math.max(0,s.byteLength-a),l=Math.min(o,c);this.debugData=new Uint8Array(s,a,l).slice().buffer}}static defaultProps={...ot.defaultProps,handle:void 0,usage:0,byteLength:0,byteOffset:0,data:null,indexType:"uint16",onMapped:void 0}}const ja=globalThis.Float16Array;function np(){return ja??Uint16Array}function h_(t){return!!(ja&&t===ja)}function ip(t){const e=Hc(t),n=sp[e];if(!n)throw new Error(`Unsupported variable shader type: ${t}`);return n}const ef=new Map;function d_(t){const e=rp(t),n=ef.get(e);if(n)return n;const i=y_[e];if(!i)throw new Error(`Unsupported attribute shader type: ${t}`);const[r,s]=i,o=r==="i32"||r==="u32",a=r!=="u32",c=g_[r]*s,l=Object.freeze({primitiveType:r,components:s,byteLength:c,integer:o,signed:a});return ef.set(e,l),l}class p_{getVariableShaderTypeInfo(e){return ip(e)}getAttributeShaderTypeInfo(e){return d_(e)}makeShaderAttributeType(e,n){return m_(e,n)}resolveAttributeShaderTypeAlias(e){return rp(e)}resolveVariableShaderTypeAlias(e){return Hc(e)}}function m_(t,e){return e===1?t:`vec${e}<${t}>`}function rp(t){return b_[t]||t}function Hc(t){return v_[t]||t}const Ii=new p_,g_={f32:4,f16:2,i32:4,u32:4},y_={f32:["f32",1],"vec2<f32>":["f32",2],"vec3<f32>":["f32",3],"vec4<f32>":["f32",4],f16:["f16",1],"vec2<f16>":["f16",2],"vec3<f16>":["f16",3],"vec4<f16>":["f16",4],i32:["i32",1],"vec2<i32>":["i32",2],"vec3<i32>":["i32",3],"vec4<i32>":["i32",4],u32:["u32",1],"vec2<u32>":["u32",2],"vec3<u32>":["u32",3],"vec4<u32>":["u32",4]},sp={f32:{type:"f32",components:1},f16:{type:"f16",components:1},i32:{type:"i32",components:1},u32:{type:"u32",components:1},"vec2<f32>":{type:"f32",components:2},"vec3<f32>":{type:"f32",components:3},"vec4<f32>":{type:"f32",components:4},"vec2<f16>":{type:"f16",components:2},"vec3<f16>":{type:"f16",components:3},"vec4<f16>":{type:"f16",components:4},"vec2<i32>":{type:"i32",components:2},"vec3<i32>":{type:"i32",components:3},"vec4<i32>":{type:"i32",components:4},"vec2<u32>":{type:"u32",components:2},"vec3<u32>":{type:"u32",components:3},"vec4<u32>":{type:"u32",components:4},"mat2x2<f32>":{type:"f32",components:4},"mat2x3<f32>":{type:"f32",components:6},"mat2x4<f32>":{type:"f32",components:8},"mat3x2<f32>":{type:"f32",components:6},"mat3x3<f32>":{type:"f32",components:9},"mat3x4<f32>":{type:"f32",components:12},"mat4x2<f32>":{type:"f32",components:8},"mat4x3<f32>":{type:"f32",components:12},"mat4x4<f32>":{type:"f32",components:16},"mat2x2<f16>":{type:"f16",components:4},"mat2x3<f16>":{type:"f16",components:6},"mat2x4<f16>":{type:"f16",components:8},"mat3x2<f16>":{type:"f16",components:6},"mat3x3<f16>":{type:"f16",components:9},"mat3x4<f16>":{type:"f16",components:12},"mat4x2<f16>":{type:"f16",components:8},"mat4x3<f16>":{type:"f16",components:12},"mat4x4<f16>":{type:"f16",components:16},"mat2x2<i32>":{type:"i32",components:4},"mat2x3<i32>":{type:"i32",components:6},"mat2x4<i32>":{type:"i32",components:8},"mat3x2<i32>":{type:"i32",components:6},"mat3x3<i32>":{type:"i32",components:9},"mat3x4<i32>":{type:"i32",components:12},"mat4x2<i32>":{type:"i32",components:8},"mat4x3<i32>":{type:"i32",components:12},"mat4x4<i32>":{type:"i32",components:16},"mat2x2<u32>":{type:"u32",components:4},"mat2x3<u32>":{type:"u32",components:6},"mat2x4<u32>":{type:"u32",components:8},"mat3x2<u32>":{type:"u32",components:6},"mat3x3<u32>":{type:"u32",components:9},"mat3x4<u32>":{type:"u32",components:12},"mat4x2<u32>":{type:"u32",components:8},"mat4x3<u32>":{type:"u32",components:12},"mat4x4<u32>":{type:"u32",components:16}};for(const t of Object.values(sp))Object.freeze(t);const b_={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>"},v_={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>",mat2x2f:"mat2x2<f32>",mat2x3f:"mat2x3<f32>",mat2x4f:"mat2x4<f32>",mat3x2f:"mat3x2<f32>",mat3x3f:"mat3x3<f32>",mat3x4f:"mat3x4<f32>",mat4x2f:"mat4x2<f32>",mat4x3f:"mat4x3<f32>",mat4x4f:"mat4x4<f32>",mat2x2i:"mat2x2<i32>",mat2x3i:"mat2x3<i32>",mat2x4i:"mat2x4<i32>",mat3x2i:"mat3x2<i32>",mat3x3i:"mat3x3<i32>",mat3x4i:"mat3x4<i32>",mat4x2i:"mat4x2<i32>",mat4x3i:"mat4x3<i32>",mat4x4i:"mat4x4<i32>",mat2x2u:"mat2x2<u32>",mat2x3u:"mat2x3<u32>",mat2x4u:"mat2x4<u32>",mat3x2u:"mat3x2<u32>",mat3x3u:"mat3x3<u32>",mat3x4u:"mat3x4<u32>",mat4x2u:"mat4x2<u32>",mat4x3u:"mat4x3<u32>",mat4x4u:"mat4x4<u32>",mat2x2h:"mat2x2<f16>",mat2x3h:"mat2x3<f16>",mat2x4h:"mat2x4<f16>",mat3x2h:"mat3x2<f16>",mat3x3h:"mat3x3<f16>",mat3x4h:"mat3x4<f16>",mat4x2h:"mat4x2<f16>",mat4x3h:"mat4x3<f16>",mat4x4h:"mat4x4<f16>"};function Qt(t,e){switch(e){case 1:return t;case 2:return t+t%2;default:return t+(4-t%4)%4}}function __(t,e={}){const n={...t},i=e.layout??"std140",r={};let s=0;for(const[o,a]of Object.entries(n))s=Wa(r,o,a,s,i);return s=Qt(s,Rn(n,i)),{layout:i,byteLength:s*4,uniformTypes:n,fields:r}}function po(t,e){const n=Hc(t),i=ip(n),r=/^mat(\d)x(\d)<.+>$/.exec(n);if(r){const o=Number(r[1]),a=Number(r[2]),c=tf(a,n,i.type),l=S_(c.size,c.alignment,e);return{alignment:c.alignment,size:o*l,components:o*a,columns:o,rows:a,columnStride:l,shaderType:n,type:i.type}}const s=/^vec(\d)<.+>$/.exec(n);return s?tf(Number(s[1]),n,i.type):{alignment:1,size:1,components:1,columns:1,rows:1,columnStride:1,shaderType:n,type:i.type}}function op(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function Wa(t,e,n,i,r){if(typeof n=="string"){const s=po(n,r),o=Qt(i,s.alignment);return t[e]={offset:o,...s},o+s.size}if(Array.isArray(n)){if(Array.isArray(n[0]))throw new Error(`Nested arrays are not supported for ${e}`);const s=n[0],o=n[1],a=cp(s,r),c=Qt(i,Rn(n,r));for(let l=0;l<o;l++)Wa(t,`${e}[${l}]`,s,c+l*a,r);return c+a*o}if(op(n)){const s=Rn(n,r);let o=Qt(i,s);for(const[a,c]of Object.entries(n))o=Wa(t,`${e}.${a}`,c,o,r);return Qt(o,s)}throw new Error(`Unsupported CompositeShaderType for ${e}`)}function ap(t,e){if(typeof t=="string")return po(t,e).size;if(Array.isArray(t)){const i=t[0],r=t[1];if(Array.isArray(i))throw new Error("Nested arrays are not supported");return cp(i,e)*r}let n=0;for(const i of Object.values(t)){const r=i;n=Qt(n,Rn(r,e)),n+=ap(r,e)}return Qt(n,Rn(t,e))}function Rn(t,e){if(typeof t=="string")return po(t,e).alignment;if(Array.isArray(t)){const i=t[0],r=Rn(i,e);return lp(e)?Math.max(r,4):r}let n=1;for(const i of Object.values(t)){const r=Rn(i,e);n=Math.max(n,r)}return w_(e)?Math.max(n,4):n}function tf(t,e,n,i){return{alignment:t===2?2:4,size:t===3?3:t,components:t,columns:1,rows:t,columnStride:t===3?3:t,shaderType:e,type:n}}function cp(t,e){const n=ap(t,e),i=Rn(t,e);return x_(n,i,e)}function x_(t,e,n){return Qt(t,lp(n)?4:e)}function S_(t,e,n){return n==="std140"?4:Qt(t,e)}function lp(t){return t==="std140"||t==="wgsl-uniform"}function w_(t){return t==="std140"||t==="wgsl-uniform"}const nf=new Map;function M_(t){const e=nf.get(t);if(e)return e;const n=Object.freeze(T_(t));return Object.hasOwn(mo,t)&&nf.set(t,n),n}function T_(t){const e=t.includes("norm"),n=!e&&!t.startsWith("float"),i=t.startsWith("s"),r=mo[t],[s,o,a]=r||["uint8 ","i32",1];return{signedType:s,primitiveType:o,byteLength:a,normalized:e,integer:n,signed:i}}function A_(t){const e=t;switch(e){case"uint8":return"unorm8";case"sint8":return"snorm8";case"uint16":return"unorm16";case"sint16":return"snorm16";default:return e}}function C_(t){const e=ArrayBuffer.isView(t)?t.constructor:t;if(h_(e))return"float16";if(e===Uint8ClampedArray)return"uint8";const n=Object.values(mo).find(i=>e===i[4]);if(!n)throw new Error(e.name);return n[0]}function I_(t){return C_(t)}function E_(t){if(t==="float16")return np();const e=mo[t];if(!e)throw new Error(t);const[,,,,n]=e;return n}function L_(t){return E_(t)}const mo={uint8:["uint8","u32",1,!1,Uint8Array],sint8:["sint8","i32",1,!1,Int8Array],unorm8:["uint8","f32",1,!0,Uint8Array],snorm8:["sint8","f32",1,!0,Int8Array],uint16:["uint16","u32",2,!1,Uint16Array],sint16:["sint16","i32",2,!1,Int16Array],unorm16:["uint16","u32",2,!0,Uint16Array],snorm16:["sint16","i32",2,!0,Int16Array],float16:["float16","f16",2,!1,Uint16Array],float32:["float32","f32",4,!1,Float32Array],uint32:["uint32","u32",4,!1,Uint32Array],sint32:["sint32","i32",4,!1,Int32Array]};class R_{getDataTypeInfo(e){return M_(e)}getNormalizedDataType(e){return A_(e)}alignTo(e,n){return Qt(e,n)}getDataType(e){return I_(e)}getTypedArrayConstructor(e){return L_(e)}}const wi=new R_,rf=new Map;class P_{getVertexFormatInfo(e){let n=rf.get(e);return n||(n=Object.freeze(this._decodeVertexFormatInfo(e)),rf.set(e,n)),n}_decodeVertexFormatInfo(e){const n=e==="snorm10-10-10-2";if(n||e==="unorm10-10-10-2")return{type:n?"snorm8":"unorm8",components:4,byteLength:4,integer:!1,signed:n,normalized:!0};let i=e==="unorm8x4-bgra"?"unorm8x4":e,r;i.endsWith("-webgl")&&(i=i.slice(0,-6),r=!0);const s=i.split("x");if(s.length>2)throw new Error(`Unsupported vertex format: ${e}`);const[o,a]=s,c=o,l=B_(e,a),u=N_(e,c);let f;try{f=r?O_(e,c,l):this.makeVertexFormat(u.signedType,l,u.normalized)}catch{throw new Error(`Unsupported vertex format: ${e}`)}if(f!==(r?e:i))throw new Error(`Unsupported vertex format: ${e}`);const h={type:c,components:l,byteLength:u.byteLength*l,integer:u.integer,signed:u.signed,normalized:u.normalized};return r&&(h.webglOnly=!0),h}makeVertexFormat(e,n,i){const r=i?wi.getNormalizedDataType(e):e;switch(r){case"uint8":case"sint8":case"unorm8":case"snorm8":case"uint16":case"sint16":case"unorm16":case"snorm16":return n===3?`${r}x3-webgl`:n===1?r:`${r}x${n}`;case"float16":if(n===3)throw new Error(`size: ${n}`);return n===1?r:`${r}x${n}`;default:return n===1?r:`${r}x${n}`}}getVertexFormatFromAttribute(e,n,i){if(!n||n>4)throw new Error(`size ${n}`);const r=n,s=wi.getDataType(e);return this.makeVertexFormat(s,r,i)}getCompatibleVertexFormat(e){let n;switch(e.primitiveType){case"f32":n="float32";break;case"i32":n="sint32";break;case"u32":n="uint32";break;case"f16":return e.components<=2?"float16x2":"float16x4"}return e.components===1?n:`${n}x${e.components}`}}const It=new P_;function N_(t,e){try{return wi.getDataTypeInfo(e)}catch{throw new Error(`Unsupported vertex format: ${t}`)}}function B_(t,e){if(!e)return 1;const n=Number(e);if(n===2||n===3||n===4)return n;throw new Error(`Unsupported vertex format: ${t}`)}function O_(t,e,n){if(n!==3)throw new Error(`Unsupported vertex format: ${t}`);switch(e){case"uint8":case"sint8":case"unorm8":case"snorm8":case"uint16":case"sint16":case"unorm16":case"snorm16":return`${e}x3-webgl`;default:throw new Error(`Unsupported vertex format: ${t}`)}}const ct="texture-compression-bc",Ie="texture-compression-astc",Kt="texture-compression-etc2",sf="texture-compression-etc1-webgl",ls="texture-compression-pvrtc-webgl",Xo="texture-compression-atc-webgl",us="float32-renderable-webgl",Yo="float16-renderable-webgl",F_="rgb9e5ufloat-renderable-webgl",Zo="snorm8-renderable-webgl",Mn="norm16-webgl",Jo="norm16-renderable-webgl",Qo="snorm16-renderable-webgl",fs="float32-filterable",of="float16-filterable-webgl",Fr=1,Dr=2,jc=4,Wc=8,Ei=16,go=5,up=10,et=Fr|Dr,hs=Fr|jc,fn=Fr|Dr|jc|Wc,qt=Fr|Dr|Ei,D_=Fr|jc|Ei,Ka=fn|Ei,af=(Dr|Wc|Ei)<<go,U_=(Dr|Wc)<<go,ut=Ei<<go,ni=Ka<<go,V_=fn<<up,ea=Ei<<up;function Kc(t){const e=fp[t];if(!e)throw new Error(`Unsupported texture format ${t}`);return e}function k_(){return fp}const $_={r8unorm:{webgpu:fn|ut},rg8unorm:{webgpu:fn|ut},"rgb8unorm-webgl":{},rgba8unorm:{webgpu:Ka},"rgba8unorm-srgb":{webgpu:fn},r8snorm:{render:Zo,webgpu:hs|af},rg8snorm:{render:Zo,webgpu:hs|af},"rgb8snorm-webgl":{},rgba8snorm:{render:Zo,webgpu:D_|U_},r8uint:{webgpu:et|ut},rg8uint:{webgpu:et|ut},rgba8uint:{webgpu:qt},r8sint:{webgpu:et|ut},rg8sint:{webgpu:et|ut},rgba8sint:{webgpu:qt},bgra8unorm:{webgpu:fn},"bgra8unorm-srgb":{webgpu:V_},r16unorm:{f:Mn,render:Jo,webgpu:ni},rg16unorm:{f:Mn,render:Jo,webgpu:ni},"rgb16unorm-webgl":{f:Mn,render:!1},rgba16unorm:{f:Mn,render:Jo,webgpu:ni},r16snorm:{f:Mn,render:Qo,webgpu:ni},rg16snorm:{f:Mn,render:Qo,webgpu:ni},"rgb16snorm-webgl":{f:Mn,render:!1},rgba16snorm:{f:Mn,render:Qo,webgpu:ni},r16uint:{webgpu:et|ut},rg16uint:{webgpu:et|ut},rgba16uint:{webgpu:qt},r16sint:{webgpu:et|ut},rg16sint:{webgpu:et|ut},rgba16sint:{webgpu:qt},r16float:{render:Yo,filter:"float16-filterable-webgl",webgpu:fn|ut},rg16float:{render:Yo,filter:of,webgpu:fn|ut},rgba16float:{render:Yo,filter:of,webgpu:Ka},r32uint:{webgpu:qt},rg32uint:{webgpu:et|ea},rgba32uint:{webgpu:qt},r32sint:{webgpu:qt},rg32sint:{webgpu:et|ea},rgba32sint:{webgpu:qt},r32float:{render:us,filter:fs,webgpu:qt},rg32float:{render:!1,filter:fs,webgpu:et|ea},"rgb32float-webgl":{render:us,filter:fs},rgba32float:{render:us,filter:fs,webgpu:qt},"rgba4unorm-webgl":{channels:"rgba",bitsPerChannel:[4,4,4,4],packed:!0},"rgb565unorm-webgl":{channels:"rgb",bitsPerChannel:[5,6,5,0],packed:!0},"rgb5a1unorm-webgl":{channels:"rgba",bitsPerChannel:[5,5,5,1],packed:!0},rgb9e5ufloat:{channels:"rgb",packed:!0,render:F_,webgpu:hs},rg11b10ufloat:{channels:"rgb",bitsPerChannel:[11,11,10,0],packed:!0,p:1,render:us,webgpu:hs|ut},rgb10a2unorm:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:fn|ut},rgb10a2uint:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:et|ut},stencil8:{attachment:"stencil",bitsPerChannel:[8,0,0,0],dataType:"uint8",webgpu:et},depth16unorm:{attachment:"depth",bitsPerChannel:[16,0,0,0],dataType:"uint16",webgpu:et},depth24plus:{attachment:"depth",bitsPerChannel:[24,0,0,0],dataType:"uint32",webgpu:et},depth32float:{attachment:"depth",bitsPerChannel:[32,0,0,0],dataType:"float32",webgpu:et},"depth24plus-stencil8":{attachment:"depth-stencil",bitsPerChannel:[24,8,0,0],packed:!0,webgpu:et},"depth32float-stencil8":{attachment:"depth-stencil",bitsPerChannel:[32,8,0,0],packed:!0,f:"depth32float-stencil8",webgpu:et}},G_={"bc1-rgb-unorm-webgl":{f:ct},"bc1-rgb-unorm-srgb-webgl":{f:ct},"bc1-rgba-unorm":{f:ct},"bc1-rgba-unorm-srgb":{f:ct},"bc2-rgba-unorm":{f:ct},"bc2-rgba-unorm-srgb":{f:ct},"bc3-rgba-unorm":{f:ct},"bc3-rgba-unorm-srgb":{f:ct},"bc4-r-unorm":{f:ct},"bc4-r-snorm":{f:ct},"bc5-rg-unorm":{f:ct},"bc5-rg-snorm":{f:ct},"bc6h-rgb-ufloat":{f:ct},"bc6h-rgb-float":{f:ct},"bc7-rgba-unorm":{f:ct},"bc7-rgba-unorm-srgb":{f:ct},"etc2-rgb8unorm":{f:Kt},"etc2-rgb8unorm-srgb":{f:Kt},"etc2-rgb8a1unorm":{f:Kt},"etc2-rgb8a1unorm-srgb":{f:Kt},"etc2-rgba8unorm":{f:Kt},"etc2-rgba8unorm-srgb":{f:Kt},"eac-r11unorm":{f:Kt},"eac-r11snorm":{f:Kt},"eac-rg11unorm":{f:Kt},"eac-rg11snorm":{f:Kt},"astc-4x4-unorm":{f:Ie},"astc-4x4-unorm-srgb":{f:Ie},"astc-5x4-unorm":{f:Ie},"astc-5x4-unorm-srgb":{f:Ie},"astc-5x5-unorm":{f:Ie},"astc-5x5-unorm-srgb":{f:Ie},"astc-6x5-unorm":{f:Ie},"astc-6x5-unorm-srgb":{f:Ie},"astc-6x6-unorm":{f:Ie},"astc-6x6-unorm-srgb":{f:Ie},"astc-8x5-unorm":{f:Ie},"astc-8x5-unorm-srgb":{f:Ie},"astc-8x6-unorm":{f:Ie},"astc-8x6-unorm-srgb":{f:Ie},"astc-8x8-unorm":{f:Ie},"astc-8x8-unorm-srgb":{f:Ie},"astc-10x5-unorm":{f:Ie},"astc-10x5-unorm-srgb":{f:Ie},"astc-10x6-unorm":{f:Ie},"astc-10x6-unorm-srgb":{f:Ie},"astc-10x8-unorm":{f:Ie},"astc-10x8-unorm-srgb":{f:Ie},"astc-10x10-unorm":{f:Ie},"astc-10x10-unorm-srgb":{f:Ie},"astc-12x10-unorm":{f:Ie},"astc-12x10-unorm-srgb":{f:Ie},"astc-12x12-unorm":{f:Ie},"astc-12x12-unorm-srgb":{f:Ie},"pvrtc-rgb4unorm-webgl":{f:ls},"pvrtc-rgba4unorm-webgl":{f:ls},"pvrtc-rgb2unorm-webgl":{f:ls},"pvrtc-rgba2unorm-webgl":{f:ls},"etc1-rgb-unorm-webgl":{f:sf},"etc1-rbg-unorm-webgl":{f:sf},"atc-rgb-unorm-webgl":{f:Xo},"atc-rgba-unorm-webgl":{f:Xo},"atc-rgbai-unorm-webgl":{f:Xo}},fp={...$_,...G_},z_=/^(r|rg|rgb|rgba|bgra)([0-9]*)([a-z]*)(-srgb)?(-webgl)?$/,H_=["rgb","rgba","bgra"],j_=["depth","stencil"],W_=5,K_=["bc1","bc2","bc3","bc4","bc5","bc6","bc7","etc1","etc2","eac","atc","astc","pvrtc"];class q_{isColor(e){return H_.some(n=>e.startsWith(n))}isDepthStencil(e){return j_.some(n=>e.startsWith(n))}isCompressed(e){return K_.some(n=>e.startsWith(n))}getInfo(e){return hp(e)}getCapabilities(e){return Y_(e)}getWebGPUCapabilities(e){const n=Kc(e);return n.webgpu!==void 0?n.webgpu:this.isCompressed(e)&&!e.endsWith("-webgl")?W_:0}computeMemoryLayout(e,n){return X_(e,n)}}const tn=new q_;function X_({format:t,width:e,height:n,depth:i,byteAlignment:r},s={}){const o=tn.getInfo(t),{bytesPerPixel:a,blockHeight:c=1,compressed:l=!1}=o,u=qa(o,e,r),f=l?Math.ceil(n/c):n;return s.bytesPerPixel=a,s.bytesPerRow=u,s.rowsPerImage=f,s.depthOrArrayLayers=i,s.bytesPerImage=u*f,s.byteLength=s.bytesPerImage*i,s}function qa(t,e,n){const{bytesPerPixel:i,bytesPerBlock:r=i,blockWidth:s=1,compressed:o=!1}=t,a=o?Math.ceil(e/s):e;return Math.ceil(a*r/n)*n}function Y_(t){const e=Kc(t),n={format:t,create:e.f??!0,render:e.render??!0,filter:e.filter??!0,blend:e.blend??!0,store:e.store??!0},i=hp(t),r=t.startsWith("depth")||t.startsWith("stencil"),s=i?.signed,o=i?.integer,a=i?.webgl,c=!!i?.compressed;return n.render&&=!r&&!c,n.filter&&=!r&&!s&&!o&&!a,n}const cf=new Map;function hp(t){let e=cf.get(t);if(!e){const n=Z_(t);n.bitsPerChannel=Object.freeze([...n.bitsPerChannel]),e=Object.freeze(n),cf.set(t,e)}return e}function Z_(t){let e=J_(t);if(tn.isCompressed(t)){e.channels="rgb",e.components=3,e.bytesPerPixel=1,e.srgb=!1,e.compressed=!0,e.bytesPerBlock=e1(t);const i=Q_(t);i&&(e.blockWidth=i.blockWidth,e.blockHeight=i.blockHeight)}const n=e.packed?null:z_.exec(t);if(n){const[,i,r,s,o,a]=n,c=`${s}${r}`,l=wi.getDataTypeInfo(c),u=l.byteLength*8,f=i?.length??1,h=[u,f>=2?u:0,f>=3?u:0,f>=4?u:0];e={format:t,attachment:e.attachment,dataType:l.signedType,components:f,channels:i,integer:l.integer,signed:l.signed,normalized:l.normalized,bitsPerChannel:h,bytesPerPixel:l.byteLength*f,packed:e.packed,srgb:e.srgb},a==="-webgl"&&(e.webgl=!0),o==="-srgb"&&(e.srgb=!0)}return t.endsWith("-webgl")&&(e.webgl=!0),t.endsWith("-srgb")&&(e.srgb=!0),e}function J_(t){const e={...Kc(t)},n=e.bytesPerPixel||1,i=e.bitsPerChannel||[8,8,8,8];return delete e.bitsPerChannel,delete e.bytesPerPixel,delete e.f,delete e.render,delete e.filter,delete e.blend,delete e.store,delete e.webgpu,{...e,format:t,attachment:e.attachment||"color",channels:e.channels||"r",components:e.components||e.channels?.length||1,bytesPerPixel:n,bitsPerChannel:i,dataType:e.dataType||"uint8",srgb:e.srgb??!1,packed:e.packed??!1,webgl:e.webgl??!1,integer:e.integer??!1,signed:e.signed??!1,normalized:e.normalized??!1,compressed:e.compressed??!1}}function Q_(t){const n=/.*-(\d+)x(\d+)-.*/.exec(t);if(n){const[,i,r]=n;return{blockWidth:Number(i),blockHeight:Number(r)}}return t.startsWith("bc")||t.startsWith("etc1")||t.startsWith("etc2")||t.startsWith("eac")||t.startsWith("atc")?{blockWidth:4,blockHeight:4}:t.startsWith("pvrtc-rgb4")||t.startsWith("pvrtc-rgba4")?{blockWidth:4,blockHeight:4}:t.startsWith("pvrtc-rgb2")||t.startsWith("pvrtc-rgba2")?{blockWidth:8,blockHeight:4}:null}function e1(t){return t.startsWith("bc1")||t.startsWith("bc4")||t.startsWith("etc1")||t.startsWith("etc2-rgb8")||t.startsWith("etc2-rgb8a1")||t.startsWith("eac-r11")||t==="atc-rgb-unorm-webgl"?8:t.startsWith("bc2")||t.startsWith("bc3")||t.startsWith("bc5")||t.startsWith("bc6h")||t.startsWith("bc7")||t.startsWith("etc2-rgba8")||t.startsWith("eac-rg11")||t.startsWith("astc")||t==="atc-rgba-unorm-webgl"||t==="atc-rgbai-unorm-webgl"?16:t.startsWith("pvrtc")?8:16}function qc(t){return typeof ImageData<"u"&&t instanceof ImageData||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement||typeof VideoFrame<"u"&&t instanceof VideoFrame||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas}function dp(t){if(typeof ImageData<"u"&&t instanceof ImageData||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas)return{width:t.width,height:t.height};if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement)return{width:t.naturalWidth,height:t.naturalHeight};if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)return{width:t.videoWidth,height:t.videoHeight};if(typeof VideoFrame<"u"&&t instanceof VideoFrame)return{width:t.displayWidth,height:t.displayHeight};throw new Error("Unknown image type")}class OR{}function t1(t,e){const n=Xa(t),i=e.map(Xa).filter(r=>r!==void 0);return[n,...i].filter(r=>r!==void 0)}function Xa(t){if(t!==void 0){if(t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean")return t;if(t instanceof Error)return t.message;if(Array.isArray(t))return t.map(Xa);if(typeof t=="object"){if(n1(t)){const e=String(t);if(e!=="[object Object]")return e}return i1(t)?r1(t):t.constructor?.name||"Object"}return String(t)}}function n1(t){return"toString"in t&&typeof t.toString=="function"&&t.toString!==Object.prototype.toString}function i1(t){return"message"in t&&"type"in t}function r1(t){const e=typeof t.type=="string"?t.type:"message",n=typeof t.message=="string"?t.message:"",i=typeof t.lineNum=="number"?t.lineNum:null,r=typeof t.linePos=="number"?t.linePos:null,s=i!==null&&r!==null?` @ ${i}:${r}`:i!==null?` @ ${i}`:"";return`${e}${s}: ${n}`.trim()}class FR{features;disabledFeatures;constructor(e=[],n){this.features=new Set(e),this.disabledFeatures=n||{}}*[Symbol.iterator](){yield*this.features}has(e){return!this.disabledFeatures?.[e]&&this.features.has(e)}}function DR(){if(typeof HTMLCanvasElement>"u")return!1;const t=HTMLCanvasElement.prototype;return"layoutSubtree"in t&&typeof t.requestPaint=="function"}class $s{get ownsHandle(){return this.props.ownsHandle??!this.props._handle}static defaultProps={...Qd};get[Symbol.toStringTag](){return"Device"}toString(){return`Device(${this.id})`}toJSON(){return this.toString()}id;props;userData={};statsManager=ep;_factories={};timestamp=0;_reused=!1;_moduleData={};wgslLanguageFeatures=new Set;_textureCaps={};disposalPromise;constructor(e){this.props={...$s.defaultProps,...e},this.id=this.props.id||ho(this[Symbol.toStringTag].toLowerCase())}[tp](){this.destroy()}[n_](){return this.disposalPromise??=this.disposeAsync().finally(()=>{this.isLost||(this.disposalPromise=void 0)}),this.disposalPromise}waitForSubmittedWork(){return Promise.resolve()}async disposeAsync(){try{this.isLost||await this.waitForSubmittedWork()}finally{this.destroy()}}getVertexFormatInfo(e){return It.getVertexFormatInfo(e)}isVertexFormatSupported(e){return!0}getTextureFormatInfo(e){return tn.getInfo(e)}getTextureFormatCapabilities(e){let n=this._textureCaps[e];if(!n){const i=this._getDeviceTextureFormatCapabilities(e);n=this._getDeviceSpecificTextureFormatCapabilities(i),this._textureCaps[e]=n}return n}getMipLevelCount(e,n,i=1){const r=Math.max(e,n,i);return 1+Math.floor(Math.log2(r))}isExternalImage(e){return qc(e)}getExternalImageSize(e){return dp(e)}isTextureFormatSupported(e){return this.getTextureFormatCapabilities(e).create}isTextureFormatFilterable(e){return this.getTextureFormatCapabilities(e).filter}isTextureFormatRenderable(e){return this.getTextureFormatCapabilities(e).render}isTextureFormatCompressed(e){return tn.isCompressed(e)}getSupportedCompressedTextureFormats(){const e=[];for(const n of Object.keys(k_()))this.isTextureFormatCompressed(n)&&this.isTextureFormatSupported(n)&&e.push(n);return e}pushDebugGroup(e){this.commandEncoder.pushDebugGroup(e)}popDebugGroup(){this.commandEncoder?.popDebugGroup()}insertDebugMarker(e){this.commandEncoder?.insertDebugMarker(e)}loseDevice(){return!1}incrementTimestamp(){return this.timestamp++}reportError(e,n,...i){if(!this.props.onError(e,n)){const s=t1(n,i);return D.error(this.type==="webgl"?"%cWebGL":"%cWebGPU","color: white; background: red; padding: 2px 6px; border-radius: 3px;",e.message,...s)}return()=>{}}debug(){if(this.props.debug)debugger;else D.once(0,`'Type luma.log.set({debug: true}) in console to enable debug breakpoints',
or create a device with the 'debug: true' prop.`)()}getDefaultCanvasContext(){if(!this.canvasContext)throw new Error("Device has no default CanvasContext. See props.createCanvasContext");return this.canvasContext}async createRenderPipelineAsync(e){return this.createRenderPipeline(e)}async createComputePipelineAsync(e){return this.createComputePipeline(e)}createFence(){throw new Error("createFence() not implemented")}beginRenderPass(e){return this.commandEncoder.beginRenderPass(e)}beginComputePass(e){return this.commandEncoder.beginComputePass(e)}writeBufferViaCommandEncoder(e,n,i,r=0){throw new Error("writeBufferViaCommandEncoder() not implemented")}generateMipmapsWebGPU(e){throw new Error("not implemented")}_createSharedRenderPipelineWebGL(e){throw new Error("_createSharedRenderPipelineWebGL() not implemented")}_createBindGroupLayoutWebGPU(e,n){throw new Error("_createBindGroupLayoutWebGPU() not implemented")}_createBindGroupWebGPU(e,n,i,r,s){throw new Error("_createBindGroupWebGPU() not implemented")}getCanvasContext(){return this.getDefaultCanvasContext()}readPixelsToArrayWebGL(e,n){throw new Error("not implemented")}readPixelsToBufferWebGL(e,n){throw new Error("not implemented")}setParametersWebGL(e){throw new Error("not implemented")}getParametersWebGL(e){throw new Error("not implemented")}withParametersWebGL(e,n){throw new Error("not implemented")}clearWebGL(e){throw new Error("not implemented")}resetWebGL(){throw new Error("not implemented")}getModuleData(e){return this._moduleData[e]||={},this._moduleData[e]}static _getCanvasContextProps(e){return e.createCanvasContext===!0?{}:e.createCanvasContext}_getDeviceTextureFormatCapabilities(e){const n=tn.getCapabilities(e),i=s=>(typeof s=="string"?this.features.has(s):s)??!0,r=i(n.create);return{format:e,create:r,render:r&&i(n.render),filter:r&&i(n.filter),blend:r&&i(n.blend),store:r&&i(n.store)}}_normalizeBufferProps(e){(e instanceof ArrayBuffer||ArrayBuffer.isView(e))&&(e={data:e});const n={...e};if((e.usage||0)&H.INDEX&&(e.indexType||(e.data instanceof Uint32Array?n.indexType="uint32":e.data instanceof Uint16Array?n.indexType="uint16":e.data instanceof Uint8Array&&(n.data=new Uint16Array(e.data),n.indexType="uint16")),!n.indexType))throw new Error("indices buffer content must be of type uint16 or uint32");return n}}class Mi extends ot{static defaultProps={...ot.defaultProps,type:"color-sampler",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge",magFilter:"nearest",minFilter:"nearest",mipmapFilter:"none",lodMinClamp:0,lodMaxClamp:32,compare:"less-equal",maxAnisotropy:1};get[Symbol.toStringTag](){return"Sampler"}constructor(e,n){n=Mi.normalizeProps(e,n),super(e,n,Mi.defaultProps)}static normalizeProps(e,n){return n}}function pp(t,e){const n=e instanceof Mi?e:t.device.createSampler(e);if(e instanceof Mi||t.adopt(n),n===t.sampler)return;const i=t.sampler;t.sampler=n,i?.owner===t&&i.destroy()}const lf=[],s1=Object.freeze({}),o1={"1d":"1d","2d":"2d","2d-array":"2d",cube:"2d","cube-array":"2d","3d":"3d"};class ue extends ot{static SAMPLE=4;static STORAGE=8;static RENDER=16;static COPY_SRC=1;static COPY_DST=2;static TEXTURE=4;static RENDER_ATTACHMENT=16;dimension;baseDimension;format;width;height;depth;mipLevels;samples;byteAlignment;ready=Promise.resolve(this);isReady=!0;updateTimestamp;get[Symbol.toStringTag](){return"Texture"}toString(){return`Texture(${this.id},${this.format},${this.width}x${this.height})`}constructor(e,n,i){if(n=ue.normalizeProps(e,n),super(e,n,ue.defaultProps),this.dimension=this.props.dimension,this.baseDimension=o1[this.dimension],this.format=this.props.format,this.width=this.props.width,this.height=this.props.height,this.depth=this.props.depth,this.mipLevels=this.props.mipLevels,this.samples=this.props.samples||1,this.dimension==="cube"&&(this.depth=6),this.props.width===void 0||this.props.height===void 0)if(e.isExternalImage(n.data)){const r=e.getExternalImageSize(n.data);this.width=r?.width||1,this.height=r?.height||1}else this.width=1,this.height=1,(this.props.width===void 0||this.props.height===void 0)&&D.warn(`${this} created with undefined width or height. This is deprecated. Use DynamicTexture instead.`)();this.byteAlignment=i?.byteAlignment||1,this.updateTimestamp=e.incrementTimestamp()}clone(e){const n=this.sampler;return this.device.createTexture({...this.props,sampler:n?.owner===this?n.props:n,...e})}_initializeOwner(e){super._initializeOwner(e);try{return this.sampler&&this.adopt(this.sampler),this}catch(n){throw this.destroy(),n}}setSampler(e){pp(this,e)}copyImageData(e){const{data:n,depth:i,...r}=e;this.writeData(n,{...r,depthOrArrayLayers:r.depthOrArrayLayers??i})}computeMemoryLayout(e=s1,n){const i=lf.pop()||{readOptions:{},layoutOptions:{}};try{const r=this._normalizeTextureReadOptions(e,i.readOptions),s=i.layoutOptions;return s.format=this.format,s.width=r.width,s.height=r.height,s.depth=r.depthOrArrayLayers,s.byteAlignment=this.byteAlignment,tn.computeMemoryLayout(s,n)}finally{lf.push(i)}}readBuffer(e,n){throw new Error("readBuffer not implemented")}readDataAsync(e){throw new Error("readBuffer not implemented")}writeBuffer(e,n){throw new Error("readBuffer not implemented")}writeData(e,n){throw new Error("readBuffer not implemented")}readDataSyncWebGL(e){throw new Error("readDataSyncWebGL not available")}generateMipmapsWebGL(){throw new Error("generateMipmapsWebGL not available")}static normalizeProps(e,n){const i={...n},{width:r,height:s}=i;return typeof r=="number"&&(i.width=Math.max(1,Math.ceil(r))),typeof s=="number"&&(i.height=Math.max(1,Math.ceil(s))),i}_initializeData(e){this.device.isExternalImage(e)?this.copyExternalImage({image:e,width:this.width,height:this.height,depth:this.depth,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1}):e&&this.copyImageData({data:e,mipLevel:0,x:0,y:0,z:0,aspect:"all"})}_normalizeCopyImageDataOptions(e,n={}){const{data:i,depth:r,depthOrArrayLayers:s}=e;if(this._normalizeTextureWriteOptions(e,n),s===void 0&&r!==void 0){const o=this.dimension==="3d"?Math.max(1,this.depth>>n.mipLevel):this.depth;n.depthOrArrayLayers=Math.min(r,o-n.z)}return n.data=i,n.depth=n.depthOrArrayLayers,n}_normalizeCopyExternalImageOptions(e,n={}){const{width:i,height:r}=e,s=this.device.getExternalImageSize(e.image),o=ue._normalizeOptions(e,ue.defaultCopyExternalImageOptions,n),a=Math.max(1,this.width>>o.mipLevel),c=this.baseDimension==="1d"?1:Math.max(1,this.height>>o.mipLevel),l=this.dimension==="3d"?Math.max(1,this.depth>>o.mipLevel):this.depth;return o.width=Math.min(i??s.width,a-o.x),o.height=Math.min(r??s.height,c-o.y),o.depth=Math.min(o.depth,l-o.z),o}_normalizeCopyElementImageOptions(e,n={}){const i=ue._normalizeOptions(e,ue.defaultCopyElementImageOptions,n),r=Math.max(1,this.width>>i.mipLevel),s=this.baseDimension==="1d"?1:Math.max(1,this.height>>i.mipLevel),o=this.dimension==="3d"?Math.max(1,this.depth>>i.mipLevel):this.depth;return i.width=Math.min(i.width??r,r-i.x),i.height=Math.min(i.height??s,s-i.y),i.depth=Math.min(i.depth,o-i.z),i}_normalizeTextureReadOptions(e,n={}){const{depthOrArrayLayers:i}=e,r=ue._normalizeOptions(e,ue.defaultTextureReadOptions,n),s=Math.max(1,this.width>>r.mipLevel),o=this.baseDimension==="1d"?1:Math.max(1,this.height>>r.mipLevel),a=this.dimension==="3d"?Math.max(1,this.depth>>r.mipLevel):this.depth;return r.width=Math.min(r.width??s,s-r.x),r.height=Math.min(r.height??o,o-r.y),r.depthOrArrayLayers=Math.min(i??a,a-r.z),r}_getSupportedColorReadOptions(e){const n=this._normalizeTextureReadOptions(e),i=tn.getInfo(this.format);switch(this._validateColorReadAspect(n),this._validateColorReadFormat(i),this.dimension){case"2d":case"cube":case"cube-array":case"2d-array":case"3d":return n;default:throw new Error(`${this} color readback does not support ${this.dimension} textures`)}}_validateColorReadAspect(e){if(e.aspect!=="all")throw new Error(`${this} color readback only supports aspect 'all'`)}_validateColorReadFormat(e){if(e.compressed)throw new Error(`${this} color readback does not support compressed formats (${this.format})`);switch(e.attachment){case"color":return;case"depth":throw new Error(`${this} color readback does not support depth formats (${this.format})`);case"stencil":throw new Error(`${this} color readback does not support stencil formats (${this.format})`);case"depth-stencil":throw new Error(`${this} color readback does not support depth-stencil formats (${this.format})`);default:throw new Error(`${this} color readback does not support format ${this.format}`)}}_normalizeTextureWriteOptions(e,n={}){const{byteOffset:i=0,bytesPerRow:r,rowsPerImage:s}=e;this._normalizeTextureReadOptions(e,n);const o=n;o.byteOffset=i;const a=this.device.getTextureFormatInfo(this.format),c=qa(a,o.width,1),l=Math.ceil(o.height/(a.blockHeight??1));if(o.bytesPerRow=r??qa(a,o.width,this.byteAlignment),o.rowsPerImage=s??l,o.bytesPerRow<c)throw new Error(`bytesPerRow must be at least ${c}`);if(o.rowsPerImage<l)throw new Error(`rowsPerImage must be at least ${l}`);const{bytesPerPixel:u}=a;if(u&&o.bytesPerRow%u!==0)throw new Error(`bytesPerRow (${o.bytesPerRow}) must be a multiple of bytesPerPixel (${u}) for ${this.format}`);return o}_getMipLevelSize(e){const n=Math.max(1,this.width>>e),i=this.baseDimension==="1d"?1:Math.max(1,this.height>>e),r=this.dimension==="3d"?Math.max(1,this.depth>>e):this.depth;return{width:n,height:i,depthOrArrayLayers:r}}getAllocatedByteLength(){let e=0;for(let n=0;n<this.mipLevels;n++){const{width:i,height:r,depthOrArrayLayers:s}=this._getMipLevelSize(n);e+=tn.computeMemoryLayout({format:this.format,width:i,height:r,depth:s,byteAlignment:1}).byteLength}return e*this.samples}static _normalizeOptions(e,n,i){for(const r in n)i[r]=e[r]===void 0?n[r]:e[r];return i}static defaultProps={...ot.defaultProps,data:null,dimension:"2d",format:"rgba8unorm",usage:ue.SAMPLE|ue.RENDER|ue.COPY_DST,width:void 0,height:void 0,depth:1,mipLevels:1,samples:void 0,sampler:{},view:void 0};static defaultCopyDataOptions={data:void 0,byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,width:void 0,height:void 0,depthOrArrayLayers:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all"};static defaultCopyExternalImageOptions={image:void 0,sourceX:0,sourceY:0,width:void 0,height:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1};static defaultCopyElementImageOptions={element:void 0,width:void 0,height:void 0,sourceX:0,sourceY:0,sourceWidth:void 0,sourceHeight:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1};static defaultTextureReadOptions={x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:"all"}}class Li extends ot{get[Symbol.toStringTag](){return"TextureView"}constructor(e,n){super(e,n,Li.defaultProps)}static defaultProps={...ot.defaultProps,format:void 0,dimension:void 0,aspect:"all",swizzle:void 0,baseMipLevel:0,mipLevelCount:void 0,baseArrayLayer:0,arrayLayerCount:void 0}}class yo extends ot{width;height;setSampler(e){return pp(this,e),this}updateTimestamp;get[Symbol.toStringTag](){return"ExternalTexture"}constructor(e,n){super(e,n,yo.defaultProps);const i=this.props.source?e.getExternalImageSize(this.props.source):null;this.width=this.props.width||i?.width||0,this.height=this.props.height||i?.height||0,this.updateTimestamp=e.incrementTimestamp()}static defaultProps={...ot.defaultProps,source:void 0,width:0,height:0,colorSpace:"srgb",sampler:{}}}function a1(t,e,n){let i="";const r=e.split(/\r?\n/),s=t.slice().sort((o,a)=>o.lineNum-a.lineNum);switch(n?.showSourceCode||"no"){case"all":let o=0;for(let a=1;a<=r.length;a++){const c=r[a-1],l=s[o];for(c&&l&&(i+=mp(c,a,n));s.length>o&&l.lineNum===a;){const u=s[o++];u&&(i+=ta(u,r,u.lineNum,{...n,inlineSource:!1}))}}for(;s.length>o;){const a=s[o++];a&&(i+=ta(a,[],0,{...n,inlineSource:!1}))}return i;case"issues":case"no":for(const a of t)i+=ta(a,r,a.lineNum,{inlineSource:n?.showSourceCode!=="no"});return i}}function ta(t,e,n,i){if(i?.inlineSource){const s=c1(e,n),o=t.linePos>0?`${" ".repeat(t.linePos+5)}^^^
`:"";return`
${s}${o}${t.type.toUpperCase()}: ${t.message}

`}const r=t.type==="error"?"red":"orange";return i?.html?`<div class='luma-compiler-log-${t.type}' style="color:${r};"><b> ${t.type.toUpperCase()}: ${t.message}</b></div>`:`${t.type.toUpperCase()}: ${t.message}`}function c1(t,e,n){let i="";for(let r=e-2;r<=e;r++){const s=t[r-1];s!==void 0&&(i+=mp(s,e,n))}return i}function mp(t,e,n){const i=n?.html?u1(t):t;return`${l1(String(e),4)}: ${i}${n?.html?"<br/>":`
`}`}function l1(t,e){let n="";for(let i=t.length;i<e;++i)n+=" ";return n+t}function u1(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}class Xc extends ot{get[Symbol.toStringTag](){return"Shader"}stage;source;compilationStatus="pending";constructor(e,n){n={...n,debugShaders:n.debugShaders||e.props.debugShaders||"errors"},super(e,{id:f1(n),...n},Xc.defaultProps),this.stage=this.props.stage,this.source=this.props.source}getCompilationInfoSync(){return null}getTranslatedSource(){return null}async debugShader(){const e=this.props.debugShaders;switch(e){case"never":return;case"errors":if(this.compilationStatus==="success")return;break}try{const n=await this.getCompilationInfo();if(e==="warnings"&&n?.length===0)return;this._displayShaderLog(n,this.id)}catch(n){D.warn(`Shader ${this.id}: failed to fetch compilation info during debug logging`,n)()}}_displayShaderLog(e,n){if(typeof document>"u"||!document?.createElement)return;const i=n,r=`${this.stage} shader "${i}"`,s=a1(e,this.source,{showSourceCode:"all",html:!0}),o=this.getTranslatedSource(),a=document.createElement("div");a.innerHTML=`<h1>Compilation error in ${r}</h1>
<div style="display:flex;position:fixed;top:10px;right:20px;gap:2px;">
<button id="copy">Copy source</button><br/>
<button id="close">Close</button>
</div>
<code><pre>${s}</pre></code>`,o&&(a.innerHTML+=`<br /><h1>Translated Source</h1><br /><br /><code><pre>${o}</pre></code>`),a.style.top="0",a.style.left="0",a.style.background="white",a.style.position="fixed",a.style.zIndex="9999",a.style.maxWidth="100vw",a.style.maxHeight="100vh",a.style.overflowY="auto",document.body.appendChild(a),a.querySelector(".luma-compiler-log-error")?.scrollIntoView(),a.querySelector("button#close").onclick=()=>{a.remove()},a.querySelector("button#copy").onclick=()=>{navigator.clipboard.writeText(this.source)}}static defaultProps={...ot.defaultProps,language:"auto",stage:void 0,source:"",sourceMap:null,entryPoint:"main",debugShaders:void 0}}function f1(t){return h1(t.source)||t.id||ho(`unnamed ${t.stage}-shader`)}function h1(t,e="unnamed"){return/#define[\s*]SHADER_NAME[\s*]([A-Za-z0-9_-]+)[\s*]/.exec(t)?.[1]??e}function d1(t,e){const n=e.parameters,i=n&&(uf(n,n.stencilFront)||uf(n,n.stencilBack)),r=i?e.depthStencilAttachmentFormat??n?.depthFormat??"depth24plus-stencil8":n?.depthFormat??e.depthStencilAttachmentFormat;if(r&&i){const o=tn.getInfo(r).attachment;if(o!=="stencil"&&o!=="depth-stencil")throw new Error("Active stencil state requires a stencil attachment format.")}const s=t.preferredDepthFormat;return r??(n?.depthWriteEnabled?s==="depth16"?"depth16unorm":s:void 0)}function uf(t,e){return(e?.compare??t.stencilCompare??"always")!=="always"||(e?.failOp??t.stencilFailOperation??"keep")!=="keep"||(e?.depthFailOp??t.stencilDepthFailOperation??"keep")!=="keep"||(e?.passOp??t.stencilPassOperation??"keep")!=="keep"}class kt extends ot{get[Symbol.toStringTag](){return"RenderPipeline"}shaderLayout;bufferLayout;linkStatus="pending";hash="";sharedRenderPipeline=null;get isPending(){return this.linkStatus==="pending"||this.vs.compilationStatus==="pending"||this.fs?.compilationStatus==="pending"}get isErrored(){return this.linkStatus==="error"||this.vs.compilationStatus==="error"||this.fs?.compilationStatus==="error"}constructor(e,n){super(e,n,kt.defaultProps),this.shaderLayout=this.props.shaderLayout,this.bufferLayout=this.props.bufferLayout||[],this.sharedRenderPipeline=this.props._sharedRenderPipeline||null}static defaultProps={...ot.defaultProps,vs:null,vertexEntryPoint:"vertexMain",vsConstants:{},fs:null,fragmentEntryPoint:"fragmentMain",fsConstants:{},shaderLayout:null,bufferLayout:[],topology:"triangle-list",colorAttachmentFormats:void 0,depthStencilAttachmentFormat:void 0,parameters:{},varyings:void 0,bufferMode:void 0,disableWarnings:!1,_sharedRenderPipeline:void 0,_uniformBlockLayouts:[],bindings:void 0,bindGroups:void 0}}class fr extends ot{get[Symbol.toStringTag](){return"ComputePipeline"}hash="";shaderLayout;constructor(e,n){super(e,n,fr.defaultProps),this.shaderLayout=n.shaderLayout}static defaultProps={...ot.defaultProps,shader:void 0,entryPoint:void 0,constants:{},shaderLayout:void 0}}const p1="cullMode frontFace unclippedDepth depthWriteEnabled depthCompare depthBias depthBiasSlopeScale depthBiasClamp stencilReadMask stencilWriteMask stencilCompare stencilPassOperation stencilFailOperation stencilDepthFailOperation".split(" "),m1="blend blendColorOperation blendColorSrcFactor blendColorDstFactor blendAlphaOperation blendAlphaSrcFactor blendAlphaDstFactor".split(" "),g1=["colorMask",...m1],y1=["sampleCount","sampleMask","sampleAlphaToCoverageEnabled"],b1="clearDepth provokingVertex polygonMode polygonOffsetLine clipDistance0 clipDistance1 clipDistance2 clipDistance3 clipDistance4 clipDistance5 clipDistance6 clipDistance7".split(" "),gp=p1.concat(y1,g1,b1),Ri=Object.create(null);for(const[t,e]of gp.entries())Ri[e]=t;const v1=Ri.clearDepth,_1=Ri.sampleCount,ff=Ri.colorMask,x1=Ri.blend;function hf(t,e,n){if(!t)return"//";let i=0,r=0;for(const o in t){const a=Ri[o];if(a!==void 0){if(e){if(a>=_1&&a<ff)continue}else if(a>=v1||!n&&a>=ff||t.blend===!1&&a>=x1)continue;a<32?i|=1<<a:r|=1<<a-32}}return`${df(t,i,0)+df(t,r,32)}/${pf(t.stencilFront)}/${pf(t.stencilBack)}`}function df(t,e,n){let i="";for(;e;e&=e-1){const r=n+31-Math.clz32(e&-e),s=t[gp[r]];s!==void 0&&(i+=typeof s=="string"?`${r}=${s.length}:${s};`:`${r}=${s};`)}return i}function pf(t){return t?`${t.compare}:${t.failOp}:${t.depthFailOp}:${t.passOp}`:""}const Yi=new WeakMap;class An{static defaultProps={...kt.defaultProps};static getDefaultPipelineFactory(e){const n=e.getModuleData("@luma.gl/core");return n.defaultPipelineFactory||=new An(e),n.defaultPipelineFactory}static beginAsyncCompilation(e){if(Yi.has(e))throw new Error("An asynchronous pipeline compilation scope is already active");const n=[];return Yi.set(e,n),n}static getAsyncCompilation(e){return Yi.get(e)}static endAsyncCompilation(e,n){if(Yi.get(e)!==n)throw new Error("The asynchronous pipeline compilation scope is not active");Yi.delete(e)}device;_hashCounter=1;_hashes=Object.create(null);_renderPipelineCache={};_computePipelineCache={};_pendingRenderPipelineCache={};_pendingComputePipelineCache={};_sharedRenderPipelineCache={};get[Symbol.toStringTag](){return"PipelineFactory"}toString(){return`PipelineFactory(${this.device.id})`}constructor(e){this.device=e}createRenderPipeline(e){if(!this.device.props._cachePipelines)return this.device.createRenderPipeline(e);const n=this._renderPipelineCache,i=this._hashRenderPipeline(e);let r=n[i]?.resource;return r?(n[i].useCount++,this.device.props.debugFactories&&D.log(3,`${this}: ${n[i].resource} reused, count=${n[i].useCount}, (id=${e.id})`)()):(r=this.device.createRenderPipeline(this._getCachedRenderPipelineProps(e)),r.hash=i,n[i]={resource:r,useCount:1},this.device.props.debugFactories&&D.log(3,`${this}: ${r} created, count=${n[i].useCount}`)()),r}async createRenderPipelineAsync(e){if(!this.device.props._cachePipelines)return await this.device.createRenderPipelineAsync(e);const n=this._hashRenderPipeline(e);return await this._createPipelineAsync(this._renderPipelineCache,this._pendingRenderPipelineCache,n,()=>this.device.createRenderPipelineAsync(this._getCachedRenderPipelineProps(e)))}createComputePipeline(e){if(!this.device.props._cachePipelines)return this.device.createComputePipeline(e);const n={...fr.defaultProps,...e},i=this._computePipelineCache,r=this._hashComputePipeline(n);let s=i[r]?.resource;return s?(i[r].useCount++,this.device.props.debugFactories&&D.log(3,`${this}: ${i[r].resource} reused, count=${i[r].useCount}, (id=${e.id})`)()):(s=this.device.createComputePipeline({...n,id:n.id?`${n.id}-cached`:void 0}),s.hash=r,i[r]={resource:s,useCount:1},this.device.props.debugFactories&&D.log(3,`${this}: ${s} created, count=${i[r].useCount}`)()),s}async createComputePipelineAsync(e){if(!this.device.props._cachePipelines)return await this.device.createComputePipelineAsync(e);const n={...fr.defaultProps,...e},i=this._hashComputePipeline(n);return await this._createPipelineAsync(this._computePipelineCache,this._pendingComputePipelineCache,i,()=>this.device.createComputePipelineAsync({...n,id:n.id?`${n.id}-cached`:void 0}))}release(e){if(!this.device.props._cachePipelines){e.destroy();return}const n=this._getCache(e),i=e.hash;n[i].useCount--,n[i].useCount===0?(this._destroyPipeline(e),this.device.props.debugFactories&&D.log(3,`${this}: ${e} released and destroyed`)()):n[i].useCount<0?(D.error(`${this}: ${e} released, useCount < 0, resetting`)(),n[i].useCount=0):this.device.props.debugFactories&&D.log(3,`${this}: ${e} released, count=${n[i].useCount}`)()}createSharedRenderPipeline(e){const n=this._hashSharedRenderPipeline(e);let i=this._sharedRenderPipelineCache[n];return i||(i={resource:this.device._createSharedRenderPipelineWebGL(e),useCount:0},this._sharedRenderPipelineCache[n]=i),i.useCount++,i.resource}releaseSharedRenderPipeline(e){if(!e.sharedRenderPipeline)return;const n=this._hashSharedRenderPipeline(e.sharedRenderPipeline.props),i=this._sharedRenderPipelineCache[n];i&&(i.useCount--,i.useCount===0&&(i.resource.destroy(),delete this._sharedRenderPipelineCache[n]))}async _createPipelineAsync(e,n,i,r){const s=e[i];if(s)return s.useCount++,s.resource;const o=n[i];if(o)return o.useCount++,await o.promise;const a={promise:void 0,useCount:1};return a.promise=r().then(c=>{delete n[i];const l=e[i];return l?(l.useCount+=a.useCount,c.destroy(),c instanceof kt&&this.releaseSharedRenderPipeline(c),l.resource):(c.hash=i,e[i]={resource:c,useCount:a.useCount},c)}).catch(c=>{throw delete n[i],c}),n[i]=a,await a.promise}_destroyPipeline(e){const n=this._getCache(e);return this.device.props._destroyPipelines?(delete n[e.hash],e.destroy(),e instanceof kt&&this.releaseSharedRenderPipeline(e),!0):!1}_getCache(e){let n;if(e instanceof fr&&(n=this._computePipelineCache),e instanceof kt&&(n=this._renderPipelineCache),!n)throw new Error(`${this}`);if(!n[e.hash])throw new Error(`${this}: ${e} matched incorrect entry`);return n}_hashComputePipeline(e){const n=this._getHash(e.shader.source),i=this._getHash(JSON.stringify([e.shaderLayout,e.entryPoint??"main",e.constants]));return`${n}/${i}`}_getCachedRenderPipelineProps(e){const n=Object.hasOwn(e,"id")?e.id:kt.defaultProps.id,i=this.device.type==="webgl"&&this.device.props._sharePipelines?this.createSharedRenderPipeline(e):void 0;return{...e,id:n?`${n}-cached`:ho("unnamed-cached"),_sharedRenderPipeline:i}}_hashRenderPipeline(e){const n=e.vs?this._getHash(e.vs.source):0,i=e.fs?this._getHash(e.fs.source):0,r=this._getHash(JSON.stringify(e.shaderLayout??null)),s=this._getHash(JSON.stringify(e.bufferLayout)??"[]"),o=e.topology??kt.defaultProps.topology;if(this.device.type==="webgl"){const m=this._getWebGLVaryingHash(e),g=this._getHash(JSON.stringify(e._uniformBlockLayouts)??"[]"),b=this._getHash(hf(e.parameters,!0,!0));return`webgl/R/${n}/${i}V${m}T${o}P${b}SL${r}UBL${g}BL${s}`}const a=(e.vertexEntryPoint??kt.defaultProps.vertexEntryPoint)||"main",c=(e.fragmentEntryPoint??kt.defaultProps.fragmentEntryPoint)||"main",l=this._getHash(`${a.length}:${a}${c}`),u=e.colorAttachmentFormats,f=!!(e.fs&&(u?u[0]:this.device.preferredColorFormat)),h=this._getHash(hf(e.parameters,!1,f)),d=o==="line-strip"||o==="triangle-strip"?e.parameters?.stripIndexFormat??"":"",p=this._getWebGPUAttachmentHash(e);return`webgpu/R/${n}/${i}T${o}I${d}EP${l}P${h}SL${r}BL${s}A${p}`}_hashSharedRenderPipeline(e){const n=e.vs?this._getHash(e.vs.source):0,i=e.fs?this._getHash(e.fs.source):0,r=this._getWebGLVaryingHash(e);return`webgl/S/${n}/${i}V${r}`}_getHash(e){return this._hashes[e]===void 0&&(this._hashes[e]=this._hashCounter++),this._hashes[e]}_getWebGLVaryingHash(e){return this._getHash(`${JSON.stringify(e.varyings)??"[]"}/${e.bufferMode??""}`)}_getWebGPUAttachmentHash(e){const n=e.colorAttachmentFormats?JSON.stringify(e.colorAttachmentFormats):`["${this.device.preferredColorFormat}"]`,i=d1(this.device,e);return this._getHash(`${n}/${i??""}`)}}class Yc{static defaultProps={...Xc.defaultProps};static getDefaultShaderFactory(e){const n=e.getModuleData("@luma.gl/core");return n.defaultShaderFactory||=new Yc(e),n.defaultShaderFactory}device;_cache={};get[Symbol.toStringTag](){return"ShaderFactory"}toString(){return`${this[Symbol.toStringTag]}(${this.device.id})`}constructor(e){this.device=e}createShader(e){if(!this.device.props._cacheShaders)return this.device.createShader(e);const n=this._hashShader(e);let i=this._cache[n];if(i)i.useCount++,this.device.props.debugFactories&&D.log(3,`${this}: Reusing shader ${i.resource.id} count=${i.useCount}`)();else{const r=this.device.createShader({...e,id:e.id?`${e.id}-cached`:void 0});this._cache[n]=i={resource:r,useCount:1},this.device.props.debugFactories&&D.log(3,`${this}: Created new shader ${r.id}`)()}return i.resource}release(e){if(!this.device.props._cacheShaders){e.destroy();return}const n=this._hashShader(e),i=this._cache[n];if(i)if(i.useCount--,i.useCount===0)this.device.props._destroyShaders&&(delete this._cache[n],i.resource.destroy(),this.device.props.debugFactories&&D.log(3,`${this}: Releasing shader ${e.id}, destroyed`)());else{if(i.useCount<0)throw new Error(`ShaderFactory: Shader ${e.id} released too many times`);this.device.props.debugFactories&&D.log(3,`${this}: Releasing shader ${e.id} count=${i.useCount}`)()}}_hashShader(e){return`${e.stage}:${e.source}`}}const mf="uniforms";function yp(t,e,n){const i=e.toLowerCase(),r=i.endsWith(mf)?i.slice(0,-mf.length):void 0,s=t.bindings.find(o=>o.name===e||r!==void 0&&o.name.toLowerCase()===r);return!s&&!n?.ignoreWarnings&&D.warn(`Binding ${e} not set: Not found in shader layout.`)(),s||null}function S1(t,e){if(!e)return{};if(w1(e))return Object.fromEntries(Object.entries(e).map(([r,s])=>[Number(r),{...s}]));const n={};for(const[i,r]of Object.entries(e)){const o=yp(t,i)?.group??0;n[o]||={},n[o][i]=r}return n}function UR(t){const e={};for(const n of Object.values(t))Object.assign(e,n);return e}function w1(t){const e=Object.keys(t);return e.length>0&&e.every(n=>/^\d+$/.test(n))}let ds;function bp(t){return(!ds||ds.byteLength<t)&&(ds=new ArrayBuffer(t)),ds}function VR(t,e){const n=bp(t.BYTES_PER_ELEMENT*e);return new t(n,0,e)}function M1(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Gs(t){return Array.isArray(t)?t.length===0||typeof t[0]=="number":M1(t)}class T1{layout;constructor(e){this.layout=e}has(e){return!!this.layout.fields[e]}get(e){const n=this.layout.fields[e];return n?{offset:n.offset,size:n.size}:void 0}getFlatUniformValues(e){const n={};for(const[i,r]of Object.entries(e)){const s=this.layout.uniformTypes[i];s?this._flattenCompositeValue(n,i,s,r):this.layout.fields[i]&&(n[i]=r)}return n}getData(e){const n=bp(this.layout.byteLength);new Uint8Array(n,0,this.layout.byteLength).fill(0);const i={i32:new Int32Array(n),u32:new Uint32Array(n),f32:new Float32Array(n),f16:new Uint16Array(n)},r=this.getFlatUniformValues(e);for(const[s,o]of Object.entries(r))this._writeLeafValue(i,s,o);return new Uint8Array(n,0,this.layout.byteLength)}_flattenCompositeValue(e,n,i,r){if(r!==void 0){if(typeof i=="string"||this.layout.fields[n]){e[n]=r;return}if(Array.isArray(i)){const s=i[0],o=i[1];if(Array.isArray(s))throw new Error(`Nested arrays are not supported for ${n}`);if(typeof s=="string"&&Gs(r)){this._flattenPackedArray(e,n,s,o,r);return}if(!Array.isArray(r)){D.warn(`Unsupported uniform array value for ${n}:`,r)();return}for(let a=0;a<Math.min(r.length,o);a++){const c=r[a];c!==void 0&&this._flattenCompositeValue(e,`${n}[${a}]`,s,c)}return}if(op(i)&&A1(r)){for(const[s,o]of Object.entries(r)){if(o===void 0)continue;const a=`${n}.${s}`;this._flattenCompositeValue(e,a,i[s],o)}return}D.warn(`Unsupported uniform value for ${n}:`,r)()}}_flattenPackedArray(e,n,i,r,s){const o=s,c=po(i,this.layout.layout).components;for(let l=0;l<r;l++){const u=l*c;if(u>=o.length)break;c===1?e[`${n}[${l}]`]=Number(o[u]):e[`${n}[${l}]`]=C1(s,u,u+c)}}_writeLeafValue(e,n,i){const r=this.layout.fields[n];if(!r){D.warn(`Uniform ${n} not found in layout`)();return}const{type:s,components:o,columns:a,rows:c,offset:l,columnStride:u}=r,f=e[s];if(o===1){f[l]=Number(i);return}const h=i;if(a===1){for(let p=0;p<o;p++)f[l+p]=Number(h[p]??0);return}let d=0;for(let p=0;p<a;p++){const m=l+p*u;for(let g=0;g<c;g++)f[m+g]=Number(h[d++]??0)}}}function A1(t){return!!t&&typeof t=="object"&&!Array.isArray(t)&&!ArrayBuffer.isView(t)}function C1(t,e,n){return Array.prototype.slice.call(t,e,n)}const I1=128;function E1(t,e,n=16){if(t===e)return!0;const i=t,r=e;if(!Gs(i)||!Gs(r)||i.length!==r.length)return!1;const s=Math.min(n,I1);if(i.length>s)return!1;for(let o=0;o<i.length;++o)if(r[o]!==i[o])return!1;return!0}function L1(t){return Gs(t)?t.slice():t}class R1{name;uniforms={};modifiedUniforms={};modified=!0;bindingLayout={};needsRedraw="initialized";constructor(e){if(this.name=e?.name||"unnamed",e?.name&&e?.shaderLayout){const n=e?.shaderLayout.bindings?.find(r=>r.type==="uniform"&&r.name===e?.name);if(!n)throw new Error(e?.name);const i=n;for(const r of i.uniforms||[])this.bindingLayout[r.name]=r}}setUniforms(e){for(const[n,i]of Object.entries(e))this._setUniform(n,i)&&!this.needsRedraw&&this.setNeedsRedraw(`${this.name}.${n}=${i}`)}setNeedsRedraw(e){this.needsRedraw=this.needsRedraw||e}getAllUniforms(){return this.modifiedUniforms={},this.needsRedraw=!1,this.uniforms||{}}_setUniform(e,n){return E1(this.uniforms[e],n)?!1:(this.uniforms[e]=L1(n),this.modifiedUniforms[e]=!0,this.modified=!0,!0)}}const P1=1024;class Ya extends dt{device;uniformBlocks=new Map;shaderBlockLayouts=new Map;shaderBlockWriters=new Map;uniformBuffers=new Map;constructor(e,n,i={}){super(),this.device=e;for(const[r,s]of Object.entries(n)){const o=r,a=__(s.uniformTypes??{},{layout:s.layout??N1(e)}),c=new T1(a);this.shaderBlockLayouts.set(o,a),this.shaderBlockWriters.set(o,c);const l=new R1({name:r});l.setUniforms(c.getFlatUniformValues(s.defaultUniforms||{})),this.uniformBlocks.set(o,l)}this._initializeOwner(i.owner)}setUniforms(e,n){for(const[i,r]of Object.entries(e)){const s=i,a=this.shaderBlockWriters.get(s)?.getFlatUniformValues(r||{});this.uniformBlocks.get(s)?.setUniforms(a||{})}this.updateUniformBuffers(n)}getUniformBufferByteLength(e){const n=this.shaderBlockLayouts.get(e)?.byteLength||0;return Math.max(n,P1)}getUniformBufferData(e){const n=this.uniformBlocks.get(e)?.getAllUniforms()||{};return this.shaderBlockWriters.get(e)?.getData(n)||new Uint8Array(0)}createUniformBuffer(e,n){n&&this.setUniforms(n);const i=this.getUniformBufferByteLength(e),r=this.device.createBuffer({usage:H.UNIFORM|H.COPY_DST,byteLength:i}),s=this.getUniformBufferData(e);return r.write(s),r}getManagedUniformBuffer(e){if(!this.uniformBuffers.get(e)){const n=this.getUniformBufferByteLength(e),i=this.device.createBuffer({usage:H.UNIFORM|H.COPY_DST,byteLength:n})._initializeOwner(this);this.uniformBuffers.set(e,i)}return this.uniformBuffers.get(e)}updateUniformBuffers(e){let n=!1;for(const i of this.uniformBlocks.keys()){const r=this.updateUniformBuffer(i,e);n||=r}return n&&D.log(3,`UniformStore.updateUniformBuffers(): ${n}`)(),n}updateUniformBuffer(e,n){const i=this.uniformBlocks.get(e);let r=this.uniformBuffers.get(e),s=!1;if(r&&i?.needsRedraw){s||=i.needsRedraw;const o=this.getUniformBufferData(e);if(r=this.uniformBuffers.get(e),r&&(n?this.device.writeBufferViaCommandEncoder(n,r,o):r.write(o)),D.level>=4){const a=this.uniformBlocks.get(e)?.getAllUniforms();D.log(4,`Writing to uniform buffer ${String(e)}`,o,a)()}}return s}}function N1(t){return t.type==="webgpu"?"wgsl-uniform":"std140"}function Za(t){return t.attributes?t.attributes.map(e=>e.attribute):[t.name]}function B1(t){return Object.fromEntries(t.attributes.map(e=>[e.name,e.location]))}function gf(t){let e=1/0;for(const n of t)n!==void 0&&(e=Math.min(e,n));return e}function O1(t,e,n){F1(e);const i=new Map;for(const r of e){const s=D1(r);if(r.attributes)for(const o of r.attributes)i.has(o.attribute)||i.set(o.attribute,{bufferName:r.name,stepMode:r.stepMode,vertexFormat:o.format,byteOffset:o.byteOffset,byteStride:s});else r.format&&!i.has(r.name)&&i.set(r.name,{bufferName:r.name,stepMode:r.stepMode,vertexFormat:r.format,byteOffset:0,byteStride:s})}return t.attributes.map(r=>{const s=i.get(r.name);!s&&n?.warnOnMissingBufferLayout&&D.warn(`layout for attribute "${r.name}" not present in buffer layout`)();const o=Ii.getAttributeShaderTypeInfo(r.type),a=s?.vertexFormat||It.getCompatibleVertexFormat(o);return{attributeName:r.name,bufferName:s?.bufferName||r.name,location:r.location,vertexFormat:a,byteOffset:s?.byteOffset??0,byteStride:s?.byteStride??It.getVertexFormatInfo(a).byteLength,stepMode:s?.stepMode||r.stepMode||(r.name.startsWith("instance")?"instance":"vertex")}}).sort((r,s)=>r.location-s.location)}function F1(t){for(const e of t)(e.attributes&&e.format||!e.attributes&&!e.format)&&D.warn(`BufferLayout ${e.name} must have either 'attributes' or 'format' field`)()}function D1(t){if(typeof t.byteStride=="number")return t.byteStride;if(t.attributes){let e=0;for(const n of t.attributes)e+=It.getVertexFormatInfo(n.format).byteLength;return e}return It.getVertexFormatInfo(t.format).byteLength}function U1(t,e){const n={},i=O1(t,e,{warnOnMissingBufferLayout:!0});for(const r of i){const s=V1(t,r);n[r.attributeName]=s}return n}function V1(t,e){const n=k1(t,e.attributeName),i=Ii.getAttributeShaderTypeInfo(n.type),r=e.vertexFormat,s=It.getVertexFormatInfo(r);return{attributeName:e.attributeName,bufferName:e.bufferName,location:n.location,shaderType:n.type,primitiveType:i.primitiveType,shaderComponents:i.components,vertexFormat:r,bufferDataType:s.type,bufferComponents:s.components,normalized:s.normalized,integer:i.integer,stepMode:e.stepMode,byteOffset:e.byteOffset,byteStride:e.byteStride}}function k1(t,e){const n=t.attributes.find(i=>i.name===e);return n||D.warn(`shader layout attribute "${e}" not present in shader`)(),n||null}class $1{name;playing=!0;speed=1;startTime=0;constructor(e={}){this.name=e.name||"unnamed",Object.assign(this,e)}setTime(e){if(!this.playing)return;const i=(e/1e3-this.startTime)*this.speed;this.applyTime(i)}}class G1{clips;animations;constructor(e){this.clips=e,this.animations=e}animate(e){D.warn(`${this.constructor.name}#animate is deprecated. Use ${this.constructor.name}#setTime instead`)(),this.setTime(e)}setTime(e){this.clips.forEach(n=>n.setTime(e))}getAnimations(){return this.clips}}function z1(t,e,n="vector"){const{input:i,output:r,interpolation:s="LINEAR"}=e;if(!i.length||!r.length||!Number.isFinite(t))return null;const o=i.length-1;if(t<=i[0]||o===0)return na(r,s,0,n);if(t>=i[o])return na(r,s,o,n);let a=0,c=o;for(;c-a>1;){const d=Math.floor((a+c)/2);i[d]<=t?a=d:c=d}const l=i[a],f=i[c]-l;if(f<=0||s==="STEP")return na(r,s,a,n);const h=(t-l)/f;switch(s){case"LINEAR":{const d=r[a],p=r[c];return!d||!p?null:n==="quaternion"?Ja(d,p,h):H1(d,p,h)}case"CUBICSPLINE":{const d=r[a*3+1],p=r[a*3+2],m=r[c*3],g=r[c*3+1];if(!d||!p||!m||!g)return null;const b=j1(d,p,m,g,f,h);return n==="quaternion"?hi(b):b}default:return null}}function Ja(t,e,n){const i=hi(t),r=hi(e);let s=i.reduce((f,h,d)=>f+h*r[d],0);const o=s<0?-1:1;if(s=Math.min(Math.abs(s),1),s>.9995)return hi(i.map((f,h)=>f+n*(r[h]*o-f)));const a=Math.acos(s),c=Math.sin(a),l=Math.sin((1-n)*a)/c,u=Math.sin(n*a)/c*o;return hi(i.map((f,h)=>f*l+r[h]*u))}function na(t,e,n,i){const r=t[e==="CUBICSPLINE"?n*3+1:n];return r?i==="quaternion"?hi(r):[...r]:null}function H1(t,e,n){return t.map((i,r)=>(1-n)*i+n*e[r])}function j1(t,e,n,i,r,s){const o=s*s,a=o*s;return t.map((c,l)=>(2*a-3*o+1)*c+(a-2*o+s)*e[l]*r+(-2*a+3*o)*i[l]+(a-o)*n[l]*r)}function hi(t){const e=Math.hypot(...t);return e>0?t.map(n=>n/e):[0,0,0,1]}class cr{name;times;values;interpolation;valueType;binding;constructor(e){this.name=e.name||e.binding.id||"unnamed",this.times=e.times,this.values=e.values,this.interpolation=e.interpolation||"LINEAR",this.valueType=e.valueType||"vector",this.binding=e.binding}get duration(){return this.times[this.times.length-1]||0}get sampler(){return{input:this.times,output:this.values,interpolation:this.interpolation}}evaluate(e){return z1(e,this.sampler,this.valueType)}}class Zc{name;tracks;duration;constructor(e){this.name=e.name||"unnamed",this.tracks=e.tracks,this.duration=e.duration??Math.max(0,...e.tracks.map(n=>n.duration))}}class W1{clip;mixer;time=0;timeScale;weight;loop;repetitions;paused=!1;playing=!1;elapsedTime=0;fade=null;constructor(e,n,i={}){this.mixer=e,this.clip=n,this.loop=i.loop||"repeat",this.repetitions=i.repetitions??Number.POSITIVE_INFINITY,this.timeScale=i.timeScale??1,this.weight=i.weight??1}play(){return this.playing=!0,this.paused=!1,this}pause(){return this.paused=!0,this}resume(){return this.playing=!0,this.paused=!1,this}stop(){return this.playing=!1,this.paused=!1,this.fade=null,this.reset()}reset(){return this.elapsedTime=0,this.time=0,this}setTime(e){return this.elapsedTime=e,this.time=this.resolveLocalTime(e),this}setLoop(e,n=Number.POSITIVE_INFINITY){return this.loop=e,this.repetitions=n,this.time=this.resolveLocalTime(this.elapsedTime),this}setEffectiveWeight(e){return this.weight=Math.max(0,e),this.fade=null,this}setEffectiveTimeScale(e){return this.timeScale=e,this}fadeIn(e){return this.scheduleFade(1,e)}fadeOut(e){return this.scheduleFade(0,e)}crossFadeTo(e,n){return e.weight=0,e.play().fadeIn(n),this.fadeOut(n)}crossFadeFrom(e,n){return e.crossFadeTo(this,n),this}advance(e){!this.playing||this.paused||(this.advanceFade(Math.abs(e)),this.elapsedTime+=e*this.timeScale,this.time=this.resolveLocalTime(this.elapsedTime),this.hasFinished()&&(this.playing=!1))}get shouldApply(){return(this.playing||this.hasFinished())&&this.weight>0}scheduleFade(e,n){return n<=0?(this.weight=e,this.fade=null,this):(this.fade={duration:n,elapsedTime:0,startWeight:this.weight,endWeight:e},this)}advanceFade(e){if(!this.fade)return;this.fade.elapsedTime+=e;const n=Math.min(this.fade.elapsedTime/this.fade.duration,1);this.weight=this.fade.startWeight+(this.fade.endWeight-this.fade.startWeight)*n,n===1&&(this.fade=null)}hasFinished(){const e=this.clip.duration;return e<=0?this.loop==="once":this.loop==="once"?this.elapsedTime>=e||this.elapsedTime<0:Number.isFinite(this.repetitions)&&Math.abs(this.elapsedTime)>=e*this.repetitions}resolveLocalTime(e){const n=this.clip.duration;if(n<=0)return 0;if(this.loop==="once")return Math.min(Math.max(e,0),n);if(Number.isFinite(this.repetitions)&&Math.abs(e)>=n*this.repetitions)return this.loop==="ping-pong"&&this.repetitions%2===0||e<0?0:n;const i=e>=0&&e<n?e:(e%n+n)%n;if(this.loop==="repeat")return i;const r=Math.floor(e/n);return Math.abs(r%2)===0?i:n-i}}class Jc{time=0;timeScale=1;clips=new Map;actions=new Map;initialValues=new Map;constructor(e=[]){e.forEach(n=>this.addClip(n))}addClip(e){return this.clips.set(e.name,e),this}clipAction(e,n){const i=typeof e=="string"?this.clips.get(e):e;if(!i)throw new Error(`Unknown animation clip: ${e}`);this.addClip(i);let r=this.actions.get(i);return r||(r=new W1(this,i,n),this.actions.set(i,r)),r}getAction(e){const n=this.clips.get(e);return n?this.actions.get(n):void 0}update(e){return this.advance(e),this.applyValues(),this}advance(e){const n=e*this.timeScale;return this.time+=n,this.actions.forEach(i=>i.advance(n)),this}setTime(e){return this.time=e,this.actions.forEach(n=>{n.paused||n.setTime(e*n.timeScale)}),this.applyValues(),this}stopAllAction(){return this.actions.forEach(e=>e.stop()),this}applyValues(){const e=new Map;this.actions.forEach(n=>{!n.shouldApply&&!(n.playing&&n.weight===0)||n.clip.tracks.forEach(i=>{const r=i.evaluate(n.time);if(!r)return;const s=i.binding.id||i.binding;if(!this.initialValues.has(s)){const l=i.binding.getValue?.();l&&this.initialValues.set(s,[...l])}if(n.weight===0&&!this.initialValues.has(s))return;const o=e.get(s);if(!o){e.set(s,{binding:i.binding,value:[...r],valueType:i.valueType,weight:n.weight});return}if(n.weight===0)return;const a=o.weight+n.weight,c=n.weight/a;o.value=i.valueType==="quaternion"?Ja(o.value,r,c):o.value.map((l,u)=>l+(r[u]-l)*c),o.weight=a})}),e.forEach(({binding:n,value:i,valueType:r,weight:s},o)=>{const a=s<1?this.initialValues.get(o):void 0;a&&a.length===i.length&&(i=r==="quaternion"?Ja(a,i,s):i.map((c,l)=>a[l]+(c-a[l])*s)),n.setValue(i)})}}function yf(t,e,n={},i){const r=(d,p=0)=>({layout:null,estimatedByteLength:p,fallbackReason:d});if(n.enabled===!1)return r("disabled");if(!t.length)return r("no-animations");const s=n.sampleRate??30,o=n.maxFrames??8192,a=n.maxBytes??64*1024*1024;if(!Number.isFinite(s)||s<=0||!Number.isSafeInteger(o)||o<=0||!Number.isSafeInteger(a)||a<=0)return r("invalid-options");if(new Set(t.map(d=>d.name)).size!==t.length)return r("unsupported-scene");let c=0;const l=[];for(const{name:d,duration:p}of t){if(!Number.isFinite(p)||p<0)return r("invalid-animation");const m=Math.max(1,Math.ceil(p*s)+1);if(!Number.isSafeInteger(m)||c+m>o)return r("frame-budget");l.push({name:d,duration:p,frameOffset:c,frameCount:m}),c+=m}let u=0,f=0,h=0;for(const{jointCount:d,morphTargetCount:p,count:m=1}of e){if(!Number.isSafeInteger(d)||d<0||!Number.isSafeInteger(p)||p<0||!Number.isSafeInteger(m)||m<1)return r("invalid-options");const g=Qc(d,p),b=c*g*16;h=Math.max(h,g),f=Math.max(f,b),u+=b*m}if(!Number.isSafeInteger(u)||u>a)return r("byte-budget",u);if(i?.type==="webgpu"){if(f>Math.min(i.limits.maxBufferSize,i.limits.maxStorageBufferBindingSize))return r("buffer-limit",u)}else if(i&&(h>i.limits.maxTextureDimension2D||c>i.limits.maxTextureDimension2D))return r("texture-limit",u);return{layout:{sampleRate:s,frameCount:c,clips:l},estimatedByteLength:u}}function Qc(t,e){return 4+t*4+e}function bf(t,e,n){const i=Math.min(Math.max(e,0)*n,t.frameCount-1),r=Math.floor(i),s=Math.min(r+1,t.frameCount-1);return[t.frameOffset+r,t.frameOffset+s,i-r]}const ia={};function bo(t="id"){ia[t]=ia[t]||1;const e=ia[t]++;return`${t}-${e}`}function ra(t,e){if(!t)throw new Error(e)}class Qa extends dt{id;matrix=new Q;display=!0;selectable=!0;hoverable=!0;position=new _e;rotation=new _e;scale=new _e(1,1,1);metadata={};userData={};props={};constructor(e={}){super();const{id:n}=e;this.id=n||bo(this.constructor.name),this._setScenegraphNodeProps(e),this._initializeOwner(e.owner)}getBounds(){return null}delete(){this.destroy()}setProps(e){return this._setScenegraphNodeProps(e),this}toString(){return`{type: ScenegraphNode, id: ${this.id})}`}setPosition(e){return ra(e.length===3,"setPosition requires vector argument"),this.position=e,this}setRotation(e){return ra(e.length===3||e.length===4,"setRotation requires vector argument"),this.rotation=e,this}setScale(e){return ra(e.length===3,"setScale requires vector argument"),this.scale=e,this}setMatrix(e,n=!0){n?this.matrix.copy(e):this.matrix=e}setMatrixComponents(e){const{position:n,rotation:i,scale:r,update:s=!0}=e;return n&&this.setPosition(n),i&&this.setRotation(i),r&&this.setScale(r),s&&this.updateMatrix(),this}updateMatrix(){if(this.matrix.identity(),this.matrix.translate(this.position),this.rotation.length===4){const e=new Q().fromQuaternion(this.rotation);this.matrix.multiplyRight(e)}else this.matrix.rotateXYZ(this.rotation);return this.matrix.scale(this.scale),this}update({position:e,rotation:n,scale:i}={}){return e&&this.setPosition(e),n&&this.setRotation(n),i&&this.setScale(i),this.updateMatrix(),this}getCoordinateUniforms(e,n){n=n||this.matrix;const i=new Q(e).multiplyRight(n),r=i.invert(),s=r.transpose();return{viewMatrix:e,modelMatrix:n,objectMatrix:n,worldMatrix:i,worldInverseMatrix:r,worldInverseTransposeMatrix:s}}_setScenegraphNodeProps(e){e.selectable!==void 0&&(this.selectable=e.selectable),e.hoverable!==void 0&&(this.hoverable=e.hoverable),e.display!==void 0&&(this.display=e.display),e?.position&&this.setPosition(e.position),e?.rotation&&this.setRotation(e.rotation),e?.scale&&this.setScale(e.scale),this.updateMatrix(),e?.matrix&&this.setMatrix(e.matrix),Object.assign(this.props,e)}}function vo(){return[[1/0,1/0,1/0],[-1/0,-1/0,-1/0]]}function _o(t,e,n){const i=new Q().copy(n);for(let r=0;r<8;r++){const s=new _e(e[r&1?1:0][0],e[r&2?1:0][1],e[r&4?1:0][2]);i.transformAsPoint(s,s);for(let o=0;o<3;o++)t[0][o]=Math.min(t[0][o],s[o]),t[1][o]=Math.max(t[1][o],s[o])}}function el(t){return Number.isFinite(t[0][0])}class Ee extends Qa{children=[];transformSource;constructor(e={}){e=Array.isArray(e)?{children:e}:e;const{children:n=[]}=e;D.assert(n.every(i=>i instanceof Qa),"every child must an instance of ScenegraphNode"),super({...e,owner:void 0}),this.transformSource=e.transformSource??null,this._initializeOwner(e.owner);try{this.add(n)}catch(i){for(const r of this.children)r.owner===this&&r.transferOwnershipTo(void 0);throw this.destroy(),i}}getBounds(){const e=vo();return this.traverse((n,{worldMatrix:i})=>{const r=n.getBounds();if(!r)return;const s=new Q(i).multiplyRight(n.matrix);_o(e,r,s)}),el(e)?e:null}onDestroy(){this.children=[]}add(...e){D.assert(!this.destroyed,"Cannot add children to a destroyed group");for(const n of e)Array.isArray(n)?this.add(...n):this.children.push(this.adopt(n));return this}remove(e){const n=this.children,i=n.indexOf(e);return i>-1&&n.splice(i,1),this}removeAll(){return this.children=[],this}findNode(e){const n=this.findNodes(e);if(n.length>1)throw new Error(`Ambiguous scenegraph path: ${e} (${n.length} matches)`);return n[0]}findNodes(e){const n=e.startsWith("/"),i=e==="/"?[]:(n?e.slice(1):e).split("/").map(c=>{if(!c||/~(?![01])/.test(c))throw new Error(`Invalid scenegraph path: ${e}`);return c.replace(/~1/g,"/").replace(/~0/g,"~")}),r=[],s=[],o=new Set,a=[{node:this,depth:0}];for(;a.length;){const{node:c,depth:l}=a.pop();if(c.destroyed)continue;$(!o.has(c)),o.add(c),s.length=l,s.push(c.id);const u=s.length-i.length;if((n?u===1:u>=0)&&i.every((f,h)=>f===s[u+h])&&r.push(c),c instanceof Ee)for(let f=c.children.length-1;f>=0;f--)a.push({node:c.children[f],depth:l+1})}return r}traverse(e,{worldMatrix:n=new Q}={}){if(this.destroyed||!this.display)return;const i=new Q(n).multiplyRight(this.matrix);for(const r of this.children)r.destroyed||!r.display||(r instanceof Ee?r.traverse(e,{worldMatrix:i}):e(r,{worldMatrix:i}))}traverseDepthSorted(e,{viewMatrix:n,worldMatrix:i=new Q,order:r="back-to-front"}){const s=new Q(n),o=[];this.traverse((c,l)=>{const u=c.getBounds(),f=new Q(l.worldMatrix).multiplyRight(c.matrix);o.push({node:c,context:{worldMatrix:f,bounds:u,depth:K1(u,f,s)},index:o.length})},{worldMatrix:new Q(i)});const a=r==="back-to-front"?-1:1;o.sort((c,l)=>a*(c.context.depth-l.context.depth)||c.index-l.index);for(const{node:c,context:l}of o)e(c,l)}preorderTraversal(e,{worldMatrix:n=new Q}={}){if(this.destroyed)return;const i=new Q(n).multiplyRight(this.matrix);e(this,{worldMatrix:i});for(const r of this.children)r.destroyed||(r instanceof Ee?r.preorderTraversal(e,{worldMatrix:i}):e(r,{worldMatrix:i}))}}function K1(t,e,n){const i=t?new _e(t[0]).add(t[1]).scale(.5):new _e;return e.transformAsPoint(i,i),n.transformAsPoint(i,i),-i[2]}class nn extends Qa{model;gpuAnimation;instanceMatrices;bounds=null;constructor(e){super({...e,owner:void 0}),this.model=e.model,this.gpuAnimation=e.gpuAnimation,this.instanceMatrices=e.instanceMatrices||null,this.bounds=e.bounds?this.instanceMatrices?q1(e.bounds,this.instanceMatrices):e.bounds:null,this.setProps(e),this._initializeOwner(e.owner);try{this.adopt(this.model),this.gpuAnimation&&this.adopt(this.gpuAnimation)}catch(n){throw this.destroy(),n}}getBounds(){return this.bounds}draw(e){return!this.destroyed&&this.model.draw(e)}}function q1(t,e){const n=vo();for(const i of e)_o(n,t,i);return el(n)?n:null}const X1=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag).get;function Y1(t){return ArrayBuffer.isView(t)?X1.call(t):void 0}function vf(t){const e=Y1(t);return e!==void 0&&e!=="BigInt64Array"&&e!=="BigUint64Array"}let Z1=0,J1=class{constructor(e){this.userData={},this.id=e.id||`geometry-${++Z1}`,this.topology=e.topology,this.attributes={};let n=e.indices?_f(e.indices):void 0;for(const[i,r]of Object.entries(e.attributes||{})){const s=_f(r);if((i==="POSITION"||i==="positions")&&(s.size||(s.size=3)),i==="indices"){if(n)throw new Error("Geometry has multiple index attributes");n=s}else this.attributes[i]=s}if(n){if(!(n.value instanceof Uint16Array||n.value instanceof Uint32Array))throw new Error("Geometry indices must be a Uint16Array or Uint32Array");n.size=1,this.indices=n,Q1(n,this.attributes)}if(this.vertexCount=e.vertexCount??ex(this.attributes,this.indices),!Number.isInteger(this.vertexCount)||this.vertexCount<0)throw new Error("Geometry vertexCount must be a non-negative integer")}getVertexCount(){return this.vertexCount}getAttributes(){return this.indices?{indices:this.indices,...this.attributes}:this.attributes}};function _f(t){const e=vf(t)?{value:t}:{...t};if(!vf(e.value))throw new Error("Geometry attributes must contain a typed-array value");if(e.size!==void 0&&(!Number.isInteger(e.size)||e.size<1))throw new Error("Geometry attribute size must be a positive integer");if(e.size&&e.value.length%e.size!==0)throw new Error("Geometry attribute length must be divisible by its size");return e}function Q1(t,e){let n=-1;for(const i of t.value)n=Math.max(n,Number(i));for(const[i,r]of Object.entries(e))if(!r.constant&&r.size){const s=r.value.length/r.size;if(n>=s)throw new Error(`Geometry index ${n} exceeds ${i} vertex count ${s}`)}}function ex(t,e){if(e)return e.value.length;let n=1/0;for(const i of Object.values(t))!i.constant&&i.size&&(n=Math.min(n,i.value.length/i.size));if(!Number.isFinite(n))throw new Error("Geometry has no countable attributes");return n}class tl extends J1{bufferLayout;constructor(e){const n={},i=new Map;for(const[o,a]of Object.entries(e.attributes)){const c=Ur(o),l=i.get(c);l&&delete n[l],i.set(c,o),n[o]=a}const r=e.indices,s=r instanceof Uint8Array?new Uint16Array(r):r&&!ArrayBuffer.isView(r)&&r.value instanceof Uint8Array?{...r,value:new Uint16Array(r.value)}:r;super({...e,attributes:n,indices:s});for(const[o,a]of Object.entries(n))!ArrayBuffer.isView(a)&&Object.isExtensible(a)&&o!=="indices"&&(Object.assign(a,this.attributes[o]),this.attributes[o]=a);this.bufferLayout=e.bufferLayout||vp(this.attributes)}}function Ur(t){switch(t){case"POSITION":return"positions";case"NORMAL":return"normals";case"TEXCOORD_0":return"texCoords";case"TEXCOORD_1":return"texCoords1";case"COLOR_0":return"colors";default:return t}}function vp(t){const e=[];for(const[n,i]of Object.entries(t)){if(!i)continue;const{value:r,size:s,normalized:o}=i;if(s===void 0)throw new Error(`Attribute ${n} is missing a size`);e.push({name:Ur(n),format:It.getVertexFormatFromAttribute(r,s,o)})}return e}function _p(t,e={}){const n=e.bufferName||"geometry";if(tx(t,n))return t;const i=e.minAttributeAlignment||4,r=e.padThreeComponentVertexFormats?sa(i,4):i,s=nx(t,e.attributes),o=[];let a=0,c=1/0;for(const[f,h]of s){if(!h)continue;if(h.constant)throw new Error(`Attribute ${f} is constant`);const{value:d,size:p,normalized:m}=h;if(!ArrayBuffer.isView(d))throw new Error(`Attribute ${f} is missing typed array data`);if(p===void 0)throw new Error(`Attribute ${f} is missing a size`);let g=It.getVertexFormatFromAttribute(d,p,m);const b=It.getVertexFormatInfo(g);let{byteLength:v}=b,y;if(e.padThreeComponentVertexFormats&&b.webglOnly){const x=wi.getDataTypeInfo(b.type);g=It.makeVertexFormat(x.signedType,4,x.normalized),v=x.byteLength*4,y=x.normalized?2**(x.byteLength*8-Number(x.signed))-1:1}a=sa(a,r),o.push({sourceName:f,attributeName:Ur(f),value:d,size:p,format:g,byteOffset:a,byteLength:v,wComponentValue:y}),a+=v;const _=d.length/p;if(!Number.isInteger(_))throw new Error(`Attribute ${f} length is not divisible by size`);c=Math.min(c,_)}if(o.length===0||!Number.isFinite(c))throw new Error(`Geometry ${t.id} has no interleavable attributes`);const l=sa(a,r),u=new ArrayBuffer(c*l);for(const f of o)ix(u,c,l,f);return new tl({id:t.id,topology:t.topology||"triangle-list",vertexCount:t.vertexCount,indices:t.indices,attributes:{[n]:{value:new Uint8Array(u),size:l,byteStride:l}},bufferLayout:[{name:n,stepMode:"vertex",byteStride:l,attributes:o.map(f=>({attribute:f.attributeName,format:f.format,byteOffset:f.byteOffset}))}]})}function tx(t,e){if(t.bufferLayout?.length!==1)return!1;const n=t.bufferLayout[0];return n.name===e&&!!n.attributes?.length&&!!t.attributes[e]}function nx(t,e){const n=new Map,i=e||Object.keys(t.attributes);for(const r of i){const s=t.attributes[r];s&&n.set(Ur(r),[r,s])}return Array.from(n.values())}function ix(t,e,n,i){const r=i.value.constructor,s=r.BYTES_PER_ELEMENT;if(i.byteOffset%s!==0||n%s!==0)throw new Error(`Attribute ${i.sourceName} is not aligned to its component type`);const o=new r(t),a=i.value,c=i.byteOffset/s,l=n/s,{wComponentValue:u}=i;if(u!==void 0){for(let f=0;f<e;f++){const h=f*3,d=f*l+c;o[d]=a[h],o[d+1]=a[h+1],o[d+2]=a[h+2],o[d+3]=u}return}for(let f=0;f<e;f++){const h=f*i.size,d=f*l+c;for(let p=0;p<i.size;p++)o[d+p]=a[h+p]}}function sa(t,e){return Math.ceil(t/e)*e}function nl(t){const e=t.value;if(e instanceof Float32Array)return e;const n=new Float32Array(e.length),i=xp(e),r=e instanceof Int8Array||e instanceof Int16Array||e instanceof Int32Array;for(let s=0;s<e.length;s++){const o=Number(e[s]);n[s]=t.normalized&&i?r?Math.max(o/i,-1):o/i:o}return n}function rx(t,e,n){const i={};for(const r of["POSITION","NORMAL","TANGENT"]){const s=t[r];if(!s)continue;const o=new Float32Array(s),a=r==="TANGENT"?4:3,c=Math.floor(s.length/a);for(let l=0;l<Math.min(e.length,n.length);l++){const u=n[l],f=e[l][r];if(!u||!f)continue;const h=r==="TANGENT"&&f.length===c*4?4:3;for(let d=0;d<c;d++){const p=d*a,m=d*h;for(let g=0;g<3;g++)o[p+g]+=(f[m+g]||0)*u}}r!=="POSITION"&&ax(o,a),i[r]=o}return i}function sx(t,e,n,i){const r={};for(const f of["POSITION","NORMAL","TANGENT"]){const h=e.attributes[f];h&&(r[f]=nl(h))}const s=rx(r,n,i),o={};for(const[f,h]of Object.entries(e.attributes))h&&(o[f]=h);for(const f of["POSITION","NORMAL","TANGENT"]){const h=s[f],d=o[f];h&&d&&(o[f]={...d,value:ox(d,h)})}const a=new tl({id:e.id,topology:e.topology||"triangle-list",vertexCount:e.vertexCount,indices:e.indices,attributes:o,bufferLayout:e.bufferLayout}),l=_p(a).attributes.geometry?.value,u=t._gpuGeometry?.attributes.geometry||t.bufferAttributes.geometry;if(l&&u){u.write(l);return}for(const f of["POSITION","NORMAL","TANGENT"]){const h=s[f];if(h){const d=f==="POSITION"?"positions":f==="NORMAL"?"normals":"TANGENT";t.bufferAttributes[d]?.write(h)}}}function ox(t,e){if(t.value instanceof Float32Array)return e;const n=t.value.slice(),i=xp(n),r=n instanceof Int8Array||n instanceof Int16Array||n instanceof Int32Array;for(let s=0;s<e.length;s++){const o=e[s];n[s]=t.normalized&&i?Math.round(Math.max(r?-1:0,Math.min(1,o))*i):o}return n}function xp(t){return t instanceof Int8Array?127:t instanceof Uint8Array||t instanceof Uint8ClampedArray?255:t instanceof Int16Array?32767:t instanceof Uint16Array?65535:t instanceof Int32Array?2147483647:t instanceof Uint32Array?4294967295:0}function ax(t,e){for(let n=0;n<t.length;n+=e){const i=Math.hypot(t[n],t[n+1],t[n+2]);i>0&&(t[n]/=i,t[n+1]/=i,t[n+2]/=i)}}function Sp(t,e){t.userData.morphWeights=[...e];const n=t.userData.morphMeshes||[];for(const i of n)i.preorderTraversal(r=>{if(!(r instanceof nn))return;const s=r.userData.morphTargets;if(!s)return;const o=r.userData.morphWeightTransport;if(o){cx(o,e),r.userData.morphWeights=[...e];return}sx(r.model,s.geometry,s.targets,e),r.userData.morphWeights=[...e]})}function cx(t,e){t.values.fill(0),t.values.set(e.slice(0,t.values.length)),t.data instanceof H?t.data.write(t.values):t.data.writeData(t.values,{width:t.packedTargetCount,height:1})}function wp(t,e,n={}){return{id:n.id,...e==="translation"||e==="rotation"||e==="scale"||e==="weights"?{poseTarget:{node:t,property:e}}:{},getValue:()=>{switch(e){case"translation":return Array.from(t.position);case"rotation":return Array.from(t.rotation);case"scale":return Array.from(t.scale);case"weights":return Array.from(t.userData.morphWeights??[]);case"visibility":return[t.display?1:0];case"selectable":return[t.selectable?1:0];case"hoverable":return[t.hoverable?1:0]}},setValue:i=>{switch(e){case"translation":t.setPosition(i).updateMatrix();break;case"rotation":t.setRotation(i).updateMatrix();break;case"scale":t.setScale(i).updateMatrix();break;case"weights":Sp(t,i);break;case"selectable":t.setProps({selectable:i[0]!==0});break;case"hoverable":t.setProps({hoverable:i[0]!==0});break;case"visibility":t.setProps({display:i[0]!==0}),n.onVisibilityChange?.();break}}}}function Mp(t){const{joints:e,meshNode:n,worldMatrices:i,inverseBindMatrices:r,target:s}=t,o=e.length,a=s&&s.length===o*16?s:new Float32Array(o*16),c=n?i.get(n)||n.matrix:void 0,l=c?new Q(c).invert():null;for(let u=0;u<o;u++){const f=e[u],h=i.get(f)||f.matrix,d=l?new Q(l).multiplyRight(h):new Q(h),p=u*16;if(r&&r.length>=p+16){const m=new Q;for(let g=0;g<16;g++)m[g]=r[p+g];d.multiplyRight(m)}a.set(d,p)}return a}class lx extends dt{layout;animationJointCount;morphTargetCount;animationFrames;animationFrameValues;animationFrameStride;animationParameters;animationParameterBuffer;animationBlend;animationBlendBuffer;constructor(e,n,i,r,s=1,o="scenegraph-animation"){super(),this.layout=n,this.animationJointCount=i,this.morphTargetCount=r,this.animationFrameStride=Qc(i,r),this.animationFrameValues=new Float32Array(n.frameCount*this.animationFrameStride*4),this.animationParameters=new Float32Array(s*4),this.animationBlend=new Float32Array(s*4);try{this.animationFrames=this.adopt(ec(e,`${o}-frames`,this.animationFrameValues,this.animationFrameStride,n.frameCount)),this.animationParameterBuffer=this.adopt(e.createBuffer({id:`${o}-instanceAnimationFrames`,data:this.animationParameters,usage:H.VERTEX|H.COPY_DST})),this.animationBlendBuffer=this.adopt(e.createBuffer({id:`${o}-instanceAnimationBlend`,data:this.animationBlend,usage:H.VERTEX|H.COPY_DST}))}catch(a){throw this.destroy(),a}}get defines(){return{HAS_GPU_CROWD_ANIMATION:!0,CROWD_ANIMATION_FRAME_STRIDE:this.animationFrameStride}}get bindings(){return{gpuAnimationFrames:this.animationFrames}}get attributes(){return{instanceAnimationFrames:this.animationParameterBuffer,instanceAnimationBlend:this.animationBlendBuffer}}get bufferLayout(){return[{name:"instanceAnimationFrames",format:"float32x4",stepMode:"instance"},{name:"instanceAnimationBlend",format:"float32x4",stepMode:"instance"}]}upload(){this.animationFrames instanceof H?this.animationFrames.write(this.animationFrameValues):this.animationFrames.writeData(this.animationFrameValues,{width:this.animationFrameStride,height:this.layout.frameCount})}}function ec(t,e,n,i,r){if(t.type==="webgpu")return t.createBuffer({id:e,data:n,usage:H.STORAGE|H.COPY_DST});const s=t.createTexture({id:e,format:"rgba32float",width:i,height:r,usage:ue.SAMPLE|ue.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}});try{return s.writeData(n,{width:i,height:r}),s}catch(o){throw s.destroy(),o}}function ux(t){return new Zc({name:t.name,duration:t.duration,tracks:t.tracks.filter(e=>!e.binding.poseTarget)})}function fx({scenes:t,clips:e,layout:n,targets:i,skins:r=[]}){const s=new Map,o=h=>{const d=s.get(h);if(d)return d;const p=new Ee({id:h.id});s.set(h,p),xf(h,p);for(const m of h.children)m instanceof Ee&&p.add(o(m));return p},a=t.map(o),c=Sf(a),l=i.map(({node:h,resources:d,relativeToBindPose:p})=>{const m=s.get(h);$(m&&d.layout===n);const g=r.find(v=>v.node===h);$(!g||!d.animationJointCount||g.joints.length<=d.animationJointCount);const b=g?.joints.map(o);return{pose:m,resources:d,inverseBind:p?new Q(c.get(m)).invert():null,joints:b,inverseBindMatrices:g?.inverseBindMatrices}});try{const h=new Jc,d=new Map;for(const p of n.clips){h.stopAllAction();for(const[v,y]of s)xf(v,y);const m=e.find(v=>v.name===p.name);$(m);const g=m.tracks.flatMap(v=>{const y=v.binding.poseTarget,_=y&&s.get(y.node);if(!_||!y)return[];let x=d.get(v.binding);return x||(x=wp(_,y.property,{id:v.binding.id}),d.set(v.binding,x)),[new cr({...v,binding:x})]}),b=h.clipAction(new Zc({name:p.name,duration:p.duration,tracks:g})).setLoop("once",1).play();for(let v=0;v<p.frameCount;v++){b.setTime(Math.min(v/n.sampleRate,p.duration)),h.update(0);const y=Sf(a);for(const{pose:_,resources:x,inverseBind:w,joints:T,inverseBindMatrices:C}of l){const L=(p.frameOffset+v)*x.animationFrameStride*4,P=x.animationFrameValues,N=y.get(_);P.set(w?new Q(w).multiplyRight(N):N,L),T&&x.animationJointCount&&Mp({joints:T,meshNode:_,worldMatrices:y,inverseBindMatrices:C,target:P.subarray(L+16,L+16+T.length*16)});const O=_.userData.morphWeights,B=L+16+x.animationJointCount*16;for(let G=0;G<x.morphTargetCount;G++)P[B+G*4]=O?.[G]??0}}}for(const{resources:p}of i)p.upload()}finally{for(const h of s.values())h.destroy()}const u=i.map(h=>h.resources),f=new Map(n.clips.map(h=>[h.name,h]));return h=>hx(h,n,f,u)}function hx(t,e,n,i){const r=t.getAnimations().filter(h=>h.action.shouldApply&&h.action.weight>0);$(r.length<=2);const s=r.find(h=>h.name===t.activeClip)||r[0],o=s&&n.get(s.name)||e.clips[0],a=r.find(h=>h!==s),c=a&&n.get(a.name),l=bf(o,s?.action.time||0,e.sampleRate),u=c&&a?bf(c,a.action.time,e.sampleRate):[0,0,0],f=(s?.action.weight||0)+(a?.action.weight||0);for(const h of i)h.animationParameters.set([...l,s?.action.weight||1]),h.animationBlend.set([...u,c&&a&&f>0?a.action.weight/f:0]),h.animationParameterBuffer.write(h.animationParameters),h.animationBlendBuffer.write(h.animationBlend)}function xf(t,e){e.setProps({position:Array.from(t.position),rotation:Array.from(t.rotation),scale:Array.from(t.scale),matrix:Array.from(t.matrix)}),e.userData.morphWeights=t.userData.morphWeights}function Sf(t){const e=new Map;for(const n of t)n.preorderTraversal((i,{worldMatrix:r})=>{i instanceof Ee&&e.set(i,r)});return e}const Pt="(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)",Nt="\\s*",Sr=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${Nt}@group\\(\\s*(\\d+)\\s*\\)${Nt}${Pt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Nt}@binding\\(\\s*(auto|\\d+)\\s*\\)${Nt}${Pt}`,"g")],tc=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${Nt}@group\\(\\s*(\\d+)\\s*\\)${Nt}${Pt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Nt}@binding\\(\\s*(auto|\\d+)\\s*\\)${Nt}${Pt}`,"g")],dx=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)${Nt}@group\\(\\s*(\\d+)\\s*\\)${Nt}${Pt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Nt}@binding\\(\\s*(\\d+)\\s*\\)${Nt}${Pt}`,"g")],px=[new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Pt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*${Pt}`,"g"),new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${Pt}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${Pt}`,"g")];function Nn(t){const e=t.split("");let n=0,i=0,r=!1,s=!1,o=!1;for(;n<t.length;){const a=t[n],c=t[n+1];if(s){o?o=!1:a==="\\"?o=!0:a==='"'&&(s=!1),n++;continue}if(r){a===`
`||a==="\r"?r=!1:e[n]=" ",n++;continue}if(i>0){if(a==="/"&&c==="*"){e[n]=" ",e[n+1]=" ",i++,n+=2;continue}if(a==="*"&&c==="/"){e[n]=" ",e[n+1]=" ",i--,n+=2;continue}a!==`
`&&a!=="\r"&&(e[n]=" "),n++;continue}if(a==='"'){s=!0,n++;continue}if(a==="/"&&c==="/"){e[n]=" ",e[n+1]=" ",r=!0,n+=2;continue}if(a==="/"&&c==="*"){e[n]=" ",e[n+1]=" ",i=1,n+=2;continue}n++}return e.join("")}function Pi(t,e){const n=Nn(t),i=[];for(const r of e){r.lastIndex=0;let s;for(s=r.exec(n);s;){const o=r===e[0],a=s.index,c=s[0].length;i.push({match:t.slice(a,a+c),index:a,length:c,bindingToken:s[o?1:2],groupToken:s[o?2:1],accessDeclaration:s[3]?.trim(),name:s[4]}),s=r.exec(n)}}return i.sort((r,s)=>r.index-s.index)}function Tp(t,e,n){const i=Pi(t,e);if(!i.length)return t;let r="",s=0;for(const o of i)r+=t.slice(s,o.index),r+=n(o),s=o.index+o.length;return r+=t.slice(s),r}function Ap(t){return/@binding\(\s*auto\s*\)/.test(Nn(t))}function mx(t,e){return Pi(t,e===Sr||e===tc?px:e).find(i=>i.bindingToken==="auto")}function gx(t,e={}){const n=Cp(t),i=yx(n);if(!i)return null;const r=bx(n,i);if(!r)return null;const s=_x(n,i,r);if(!s)return null;if(e.scanVertexAttributes===!1)return{attributes:[],bindings:s};const o=vx(n,i);if(!o)return null;const a=Tx(n,i,r,o,e.vertexEntryPoint);return a?{attributes:a,bindings:s}:null}function Cp(t){const e=Nn(t),n=/[A-Za-z_][A-Za-z0-9_]*|(?:0[xX][0-9A-Fa-f]+|\d+)|[@(){}<>\[\]:,;=]/g,i=[];let r=n.exec(e);for(;r;)i.push({value:r[0],index:r.index}),r=n.exec(e);return i}function yx(t){const e=[];let n=0;for(const i of t){if(i.value==="}"&&n===0)return null;e.push(n),i.value==="{"?n++:i.value==="}"&&n--}return n===0?e:null}function bx(t,e){const n=new Map;for(let i=0;i<t.length;i++){if(e[i]!==0||t[i].value!=="alias")continue;const r=t[i+1]?.value;if(!Vr(r)||t[i+2]?.value!=="="||n.has(r))return null;const s=Lp(t,e,i+3,";");if(s<0||s===i+3)return null;n.set(r,zs(t.slice(i+3,s))),i=s}return n}function vx(t,e){const n=new Map;for(let i=0;i<t.length;i++){if(e[i]!==0||t[i].value!=="struct")continue;const r=t[i+1]?.value,s=i+2;if(!Vr(r)||n.has(r)||t[s]?.value!=="{")return null;const o=rl(t,s,"{","}");if(o<0)return null;n.set(r,t.slice(s+1,o)),i=o}return n}function _x(t,e,n){const i=[],r=new Set,s=new Set;for(let o=0;o<t.length;o++){if(e[o]!==0||t[o].value!=="var")continue;const a=Rp(t,e,o),c=t.slice(a,o),l=nc(c,"group"),u=nc(c,"binding");if(l===null||u===null||l===void 0!=(u===void 0))return null;if(l===void 0||u===void 0)continue;let f=o+1,h=[];if(t[f]?.value==="<"){const v=rl(t,f,"<",">");if(v<0)return null;const y=xo(t.slice(f+1,v),",");if(!y)return null;h=y.map(zs),f=v+1}const d=t[f]?.value;if(!Vr(d)||t[f+1]?.value!==":")return null;const p=Lp(t,e,f+2,";");if(p<0||p===f+2)return null;const m=il(zs(t.slice(f+2,p)),n);if(!m)return null;const g=xx({name:d,group:l,location:u,addressSpace:h,resourceType:m}),b=`${l}:${u}`;if(!g||r.has(b)||s.has(d))return null;i.push(g),r.add(b),s.add(d),o=p}return Mx(i),i.sort((o,a)=>o.group-a.group||o.location-a.location||o.name.localeCompare(a.name))}function xx(t){const{name:e,group:n,location:i,addressSpace:r,resourceType:s}=t,o={name:e,group:n,location:i};if(r[0]==="uniform"&&r.length===1)return{...o,type:"uniform"};if(r[0]==="storage"&&r.length<=2){const a=r[1]||"read";return a==="read"?{...o,type:"read-only-storage"}:a==="read_write"?{...o,type:"storage"}:null}return r.length>0?null:s==="sampler"||s==="sampler_comparison"?{...o,type:"sampler",...s==="sampler_comparison"?{samplerType:"comparison"}:{}}:s==="texture_external"?{...o,type:"external-texture"}:Sx(o,s)||wx(o,s)}function Sx(t,e){const n=/^texture_storage_(1d|2d|2d_array|3d)<([A-Za-z0-9_]+),(read|write|read_write)>$/.exec(e);if(!n)return null;const i={read:"read-only",write:"write-only",read_write:"read-write"}[n[3]];return{...t,type:"storage",format:n[2],access:i,viewDimension:ic(n[1])}}function wx(t,e){const n=/^texture_(multisampled_)?(1d|2d|2d_array|cube|cube_array|3d)<(f32|i32|u32)>$/.exec(e);if(n){if(n[1]&&n[2]!=="2d")return null;const r={f32:"float",i32:"sint",u32:"uint"}[n[3]];return{...t,type:"texture",viewDimension:ic(n[2]),sampleType:r,multisampled:!!n[1]}}const i=/^texture_depth_(multisampled_)?(2d|2d_array|cube|cube_array)$/.exec(e);return!i||i[1]&&i[2]!=="2d"?null:{...t,type:"texture",viewDimension:ic(i[2]),sampleType:"depth",multisampled:!!i[1]}}function Mx(t){for(const e of t){if(e.type!=="sampler"||e.samplerType||!e.name.endsWith("Sampler"))continue;const n=e.name.slice(0,-7);t.find(r=>r.type==="texture"&&r.name===n&&r.group===e.group)?.sampleType==="depth"&&(e.samplerType="non-filtering")}}function Tx(t,e,n,i,r){const s=Ax(t,e);if(!s)return null;const o=s.filter(d=>d.vertex),a=r?o.find(d=>d.name===r):o.length===1?o[0]:void 0;if(!a)return o.length===0&&!r?[]:null;const c=xo(a.parameters,",");if(!c)return null;const l=[],u=new Set,f=new Set,h=new Set;for(const d of c)if(d.length>0&&!Ip({declaration:d,aliases:n,structures:i,attributes:l,attributeLocations:u,attributeNames:f,visitedStructures:h}))return null;return l.sort((d,p)=>d.location-p.location||d.name.localeCompare(p.name))}function Ax(t,e){const n=[],i=new Set;for(let r=0;r<t.length;r++){if(e[r]!==0||t[r].value!=="fn")continue;const s=t[r+1]?.value,o=r+2;if(!Vr(s)||i.has(s)||t[o]?.value!=="(")return null;const a=rl(t,o,"(",")");if(a<0)return null;const c=Rp(t,e,r);n.push({name:s,vertex:Ep(t.slice(c,r),"vertex"),parameters:t.slice(o+1,a)}),i.add(s),r=a}return n}function Ip(t){const{declaration:e,aliases:n,structures:i,attributes:r,attributeLocations:s,attributeNames:o,visitedStructures:a}=t,c=Ex(e,":");if(c<1||c===e.length-1)return!1;const l=Lx(e.slice(0,c)),u=nc(e.slice(0,c),"location"),f=Ep(e.slice(0,c),"builtin"),h=il(zs(e.slice(c+1)),n);if(!l||u===null||!h||u!==void 0&&f)return!1;if(u!==void 0){const m=Ix(h);return!m||s.has(u)||o.has(l)?!1:(r.push({name:l,location:u,type:m}),s.add(u),o.add(l),!0)}if(f)return!0;const d=i.get(h);if(!d||a.has(h))return!1;const p=xo(d,",");if(!p)return!1;a.add(h);for(const m of p)if(m.length>0&&!Ip({...t,declaration:m}))return!1;return a.delete(h),!0}function il(t,e,n=new Set){const i=Cp(t);let r="";for(const s of i){const o=e.get(s.value);if(!o){r+=Cx(s.value);continue}if(n.has(s.value))return null;const a=new Set(n);a.add(s.value);const c=il(o,e,a);if(!c)return null;r+=c}return r}function Cx(t){const e=/^(vec[234]|mat[234]x[234])([fiuh])$/.exec(t);if(!e)return t;const n={f:"f32",i:"i32",u:"u32",h:"f16"}[e[2]];return`${e[1]}<${n}>`}function Ix(t){return/^(?:i32|u32|f32|f16|vec[234]<(?:i32|u32|f32|f16)>)$/.test(t)?t:null}function nc(t,e){let n;for(let i=0;i<t.length;i++)if(!(t[i].value!=="@"||t[i+1]?.value!==e)){if(n!==void 0||t[i+2]?.value!=="("||!/^\d+$/.test(t[i+3]?.value||"")||t[i+4]?.value!==")")return null;n=Number(t[i+3].value)}return n}function Ep(t,e){return t.some((n,i)=>n.value==="@"&&t[i+1]?.value===e)}function ic(t){return t.replace("_","-")}function rl(t,e,n,i){let r=0;for(let s=e;s<t.length;s++)if(t[s].value===n)r++;else if(t[s].value===i&&--r===0)return s;return-1}function xo(t,e){const n=[];let i=0;const r={"(":0,"<":0,"[":0,"{":0},s=Object.keys(r),o={")":"(",">":"<","]":"[","}":"{"};for(let a=0;a<t.length;a++){const c=t[a].value;if(c===e&&s.every(l=>r[l]===0)){n.push(t.slice(i,a)),i=a+1;continue}if(c in r)r[c]++;else if(c in o){const l=o[c];if(r[l]--,r[l]<0)return null}}return s.every(a=>r[a]===0)?(n.push(t.slice(i)),n):null}function Ex(t,e){const n=xo(t,e);return n&&n.length===2?n[0].length:-1}function Lp(t,e,n,i){for(let r=n;r<t.length;r++)if(e[r]===0&&t[r].value===i)return r;return-1}function Rp(t,e,n){for(let i=n-1;i>=0;i--)if(t[i].value===";"&&e[i]===0||t[i].value==="}"&&e[i]===1)return i+1;return 0}function Lx(t){for(let e=t.length-1;e>=0;e--)if(Vr(t[e].value))return t[e].value;return null}function zs(t){return t.map(e=>e.value).join("")}function Vr(t){return!!(t&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(t))}function rn(t,e){if(!t){const n=new Error(e||"shaders: assertion failed.");throw Error.captureStackTrace?.(n,rn),n}}const oa={number:{type:"number",validate(t,e){return Number.isFinite(t)&&typeof e=="object"&&(e.max===void 0||t<=e.max)&&(e.min===void 0||t>=e.min)}},array:{type:"array",validate(t,e){return Array.isArray(t)||ArrayBuffer.isView(t)}}};function Rx(t){const e={};for(const[n,i]of Object.entries(t))e[n]=Px(i);return e}function Px(t){let e=wf(t);if(e!=="object")return{value:t,...oa[e],type:e};if(typeof t=="object")return t?t.type!==void 0?{...t,...oa[t.type],type:t.type}:t.value===void 0?{type:"object",value:t}:(e=wf(t.value),{...t,...oa[e],type:e}):{type:"object",value:null};throw new Error("props")}function wf(t){return Array.isArray(t)||ArrayBuffer.isView(t)?"array":typeof t}function sl(t){t.map(e=>Nx(e))}function Nx(t){if(t.instance)return;sl(t.dependencies||[]);const{propTypes:e={},deprecations:n=[]}=t,i={parsedDeprecations:Bx(n),normalizedInjections:{vertex:{},fragment:{}}};e&&(i.propValidators=Rx(e)),t.instance=i;let r={};e&&(r=Object.entries(e).reduce((s,[o,a])=>{const c=a?.value;return c&&(s[o]=c),s},{})),t.defaultUniforms={...t.defaultUniforms,...r}}function Pp(t,e,n){t.deprecations?.forEach(i=>{i.regex?.test(e)&&(i.deprecated?n.deprecated(i.old,i.new)():n.removed(i.old,i.new)())})}function Bx(t){return t.forEach(e=>{e.type==="function"?e.regex=new RegExp(`\\b${e.old}\\(`):e.regex=new RegExp(`${e.type} ${e.old};`)}),t}function Ti(t){const e=new Set,n=new Set,i=[],r=new Map;function s(c){const l=r.get(c.name);if(l&&l!==c)throw new Error(`Shader module name collision: Multiple different module objects share the name "${c.name}". Each module object must have a unique name.`);r.set(c.name,c)}function o(c,l){if(n.has(c)){const f=[...l,c.name].join(" -> ");throw new Error(`Shader module dependency cycle detected: ${f}`)}if(e.has(c))return;s(c),n.add(c);const u=[...l,c.name];if(c.dependencies)for(const f of c.dependencies)o(f,u);n.delete(c),e.add(c),i.push(c)}for(const c of t)o(c,[]);const a=new Set;for(const c of i)c.implements!==void 0&&(rn(!a.has(c.implements)),a.add(c.implements));return sl(i),i}const Ox=`#ifdef MODULE_LOGDEPTH
  logdepth_adjustPosition(gl_Position);
#endif
`,Fx=`#ifdef MODULE_MATERIAL
  fragColor = material_filterColor(fragColor);
#endif

#ifdef MODULE_LIGHTING
  fragColor = lighting_filterColor(fragColor);
#endif

#ifdef MODULE_FOG
  fragColor = fog_filterColor(fragColor);
#endif

#ifdef MODULE_PICKING
  fragColor = picking_filterHighlightColor(fragColor);
  fragColor = picking_filterPickingColor(fragColor);
#endif

#ifdef MODULE_LOGDEPTH
  logdepth_setFragDepth();
#endif
`,Dx={vertex:Ox,fragment:Fx},Mf=/void\s+main\s*\([^)]*\)\s*\{\n?/,Tf=/}\n?[^{}]*$/,aa=[],Ps="__LUMA_INJECT_DECLARATIONS__";function ol(t,e,n){const i={};for(const r of t){const s=r[e];if(s===void 0)continue;if(r.stage!=="vertex"&&r.stage!=="fragment"||r.target.includes(":"))throw new Error("Shader injection targets require an explicit stage and unqualified target");const o=`${r.stage==="vertex"?"vs":"fs"}:${r.target}`;if(!/^(vs|fs):(?:#(?:decl|main-start|main-end)|[A-Za-z_][A-Za-z0-9_]*)$/.test(o))throw new Error(`Shader injection target "${o}" must be a named shader injection target`);i[o]||=[],i[o].push({injection:s,order:r.order??0,...n?{pluginName:n}:{}})}return i}function Hs(t,e,n,i=!1,r="glsl",s={}){const o=e==="vertex";for(const a in n){const c=n[a];c.sort((u,f)=>u.order-f.order),aa.length=c.length;for(let u=0,f=c.length;u<f;++u)aa[u]=c[u].injection;const l=`${aa.join(`
`)}
`;switch(a){case"vs:#decl":(r==="wgsl"||o)&&(t=t.replace(Ps,l));break;case"vs:#main-start":(r==="wgsl"||o)&&(t=r==="wgsl"?ps(t,"vertex",l,"start",s.vertex):t.replace(Mf,u=>u+l));break;case"vs:#main-end":(r==="wgsl"||o)&&(t=r==="wgsl"?ps(t,"vertex",l,"end",s.vertex):t.replace(Tf,u=>l+u));break;case"fs:#decl":(r==="wgsl"||!o)&&(t=t.replace(Ps,l));break;case"fs:#main-start":(r==="wgsl"||!o)&&(t=r==="wgsl"?ps(t,"fragment",l,"start",s.fragment):t.replace(Mf,u=>u+l));break;case"fs:#main-end":(r==="wgsl"||!o)&&(t=r==="wgsl"?ps(t,"fragment",l,"end",s.fragment):t.replace(Tf,u=>l+u));break;default:t=t.replace(a,u=>u+l)}}return t=t.replace(Ps,""),i&&(t=t.replace(/\}\s*$/,a=>a+Dx[e])),t}function ps(t,e,n,i,r){const s=Ux(t,e,r);if(!s)return t;if(i==="start"){const o=s.openBraceIndex+1;return`${t.slice(0,o)}
${n}${t.slice(o)}`}return`${t.slice(0,s.closeBraceIndex)}${n}${t.slice(s.closeBraceIndex)}`}function Ux(t,e,n){const i=e==="vertex"?"@vertex":"@fragment",r=t.indexOf(i);if(r<0)return null;const s=n?t.search(new RegExp(`\\bfn\\s+${Vx(n)}\\s*\\(`)):t.indexOf("fn",r);if(s<0)return null;const o=t.indexOf("{",s);if(o<0)return null;let a=0;for(let c=o;c<t.length;c++){const l=t[c];if(l==="{")a++;else if(l==="}"&&(a--,a===0))return{openBraceIndex:o,closeBraceIndex:c}}return null}function Vx(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function kx(t=[],e){const n={modules:[],injectionTargets:[],defines:{},injections:{},vertexInputs:{},interStageVariables:{}};for(const s of t)Gx(n,s,e);const{vertexInputs:i,interStageVariables:r}=n;for(const s of Object.keys(r))if(i[s])throw new Error(`ShaderPlugin name "${s}" cannot be both a vertex input and a varying`);return n}function $x(t=[],e=[],n={}){const i=[...t],r=new Map;for(const s of i){const o=r.get(s.name);o&&o!==s&&n.onConflict?.(s.name,o,s),o||r.set(s.name,s)}for(const s of e){const o=r.get(s.name);o&&o!==s&&n.onConflict?.(s.name,o,s),o||(i.push(s),r.set(s.name,s))}return i}function Gx(t,e,n){e.module&&t.modules.push(e.module),e.defines&&Object.assign(t.defines,e.defines);for(const[s,o]of Object.entries(e.vertexInputs||{})){Af(s,"vertex input");const a=t.vertexInputs[s];if(a&&a!==o)throw new Error(`ShaderPlugin vertex input "${s}" has conflicting types "${a}" and "${o}"`);t.vertexInputs[s]=o}for(const[s,o]of Object.entries(e.interStageVariables||{})){Af(s,"varying");const a=zx(s,o),c=t.interStageVariables[s];if(c&&(c.type!==a.type||c.interpolation!==a.interpolation))throw new Error(`ShaderPlugin varying "${s}" has conflicting declarations "${c.type}/${c.interpolation}" and "${a.type}/${a.interpolation}"`);t.interStageVariables[s]=a}for(const s of e.injectionTargets||[]){const o=s[n];if(!o)continue;const a=`${s.stage==="vertex"?"vs":"fs"}:${s.name}`;if(!/^(vs|fs):[A-Za-z_][A-Za-z0-9_]*$/.test(a))throw new Error(`Invalid ShaderPlugin injection target ${a}`);const c=t.injectionTargets.find(u=>u.stage===s.stage&&u.name===s.name),l=c?.[n];if(l&&(l.parameters!==o.parameters||(l.returnType||"void")!==(o.returnType||"void")||l.header!==o.header||l.footer!==o.footer))throw new Error(`Conflicting ShaderPlugin injection target ${a}`);c||t.injectionTargets.push({name:s.name,stage:s.stage,[n]:o})}const i=Array.isArray(e.injections)?e.injections:Object.entries(e.injections||{}).flatMap(([s,o])=>{const a=Hx(s,n);if(a===void 0)return[];const[c,...l]=a.split(":");if(c!=="vs"&&c!=="fs")throw new Error(`Invalid ShaderPlugin injection ${s}`);return[{stage:c==="vs"?"vertex":"fragment",target:l.join(":"),[n]:o}]}),r=ol(i,n,e.name);for(const[s,o]of Object.entries(r))t.injections[s]||=[],t.injections[s].push(...o)}function Af(t,e){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(t)||t.startsWith("_luma_"))throw new Error(`ShaderPlugin ${e} "${t}" must be a valid non-reserved identifier`)}function zx(t,e){const{primitiveType:n}=Ii.getAttributeShaderTypeInfo(e.type),i=n==="i32"||n==="u32",r=e.interpolation||(i?"flat":"smooth");if(i&&r==="smooth")throw new Error(`ShaderPlugin integer varying "${t}" must use flat interpolation`);return{type:e.type,interpolation:r}}function Hx(t,e){const n=/^(glsl|wgsl):([\s\S]+)$/.exec(t);return n?n[1]===e?n[2]:void 0:t}const jx=/^(?:uniform\s+)?(?:(?:lowp|mediump|highp)\s+)?[A-Za-z0-9_]+(?:<[^>]+>)?\s+([A-Za-z0-9_]+)(?:\s*\[[^\]]+\])?\s*;/,Wx=/((?:layout\s*\([^)]*\)\s*)*)uniform\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}\s*([A-Za-z_][A-Za-z0-9_]*)?\s*;/g;function al(t){return`${t.name}Uniforms`}function Kx(t,e){const n=e==="wgsl"?t.source:e==="vertex"?t.vs:t.fs;if(!n)return null;const i=al(t);return Zx(n,e==="wgsl"?"wgsl":"glsl",i)}function qx(t,e){const n=Object.keys(t.uniformTypes||{});if(!n.length)return null;const i=Kx(t,e);return i?{moduleName:t.name,uniformBlockName:al(t),stage:e,expectedUniformNames:n,actualUniformNames:i,matches:eS(n,i)}:null}function Xx(t,e,n={}){const i=qx(t,e);if(!i||i.matches)return i;const r=tS(i);return n.log?.error?.(r,i)(),n.throwOnError!==!1&&rn(!1,r),i}function cl(t){const e=[],n=Np(t);for(const i of n.matchAll(Wx)){const r=i[1]?.trim()||null;e.push({blockName:i[2],body:i[3],instanceName:i[4]||null,layoutQualifier:r,hasLayoutQualifier:!!r,isStd140:!!(r&&/\blayout\s*\([^)]*\bstd140\b[^)]*\)/.exec(r))})}return e}function Yx(t,e,n,i){const r=cl(t).filter(o=>!o.isStd140),s=new Set;for(const o of r){if(s.has(o.blockName))continue;s.add(o.blockName);const a="",c=o.hasLayoutQualifier?`declares ${nS(o.layoutQualifier)} instead of layout(std140)`:"does not declare layout(std140)",l=`${a}${e} shader uniform block ${o.blockName} ${c}. luma.gl host-side shader block packing assumes explicit layout(std140) for GLSL uniform blocks. Add \`layout(std140)\` to the block declaration.`;n?.warn?.(l,o)()}return r}function Zx(t,e,n){const i=Np(t),r=e==="wgsl"?Jx(i,n):Qx(i,n);if(!r)return null;const s=[],o=e==="wgsl"?r.split(/;|,(?=\s*[A-Za-z0-9_]+\s*:)/):r.replace(/^\s*#.*$/gm,"").split(";");for(const a of o){const c=a.replace(/\s+/g," ").trim(),l=e==="wgsl"?c.match(/^([A-Za-z0-9_]+)\s*:/):`${c};`.match(jx);l&&s.push(l[1])}return s}function Jx(t,e){const n=new RegExp(`\\bstruct\\s+${e}\\b`,"m").exec(t);if(!n)return null;const i=t.indexOf("{",n.index);if(i<0)return null;let r=0;for(let s=i;s<t.length;s++){const o=t[s];if(o==="{"){r++;continue}if(o==="}"&&(r--,r===0))return t.slice(i+1,s)}return null}function Qx(t,e){return cl(t).find(i=>i.blockName===e)?.body||null}function eS(t,e){if(t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(t[n]!==e[n])return!1;return!0}function tS(t){const{expectedUniformNames:e,actualUniformNames:n}=t,i=e.filter(a=>!n.includes(a)),r=n.filter(a=>!e.includes(a)),s=[`Expected ${e.length} fields, found ${n.length}.`],o=iS(e,n);return o&&s.push(o),i.length&&s.push(`Missing from shader block (${i.length}): ${Cf(i)}.`),r.length&&s.push(`Unexpected in shader block (${r.length}): ${Cf(r)}.`),e.length<=12&&n.length<=12&&(i.length||r.length)&&(s.push(`Expected: ${e.join(", ")}.`),s.push(`Actual: ${n.join(", ")}.`)),`${t.moduleName}: ${t.stage} shader uniform block ${t.uniformBlockName} does not match module.uniformTypes. ${s.join(" ")}`}function Np(t){return t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"")}function nS(t){return t.replace(/\s+/g," ").trim()}function iS(t,e){const n=Math.min(t.length,e.length);for(let i=0;i<n;i++)if(t[i]!==e[i])return`First mismatch at field ${i+1}: expected ${t[i]}, found ${e[i]}.`;return t.length>e.length?`Shader block ends after field ${e.length}; expected next field ${t[e.length]}.`:e.length>t.length?`Shader block has extra field ${e.length}: ${e[t.length]}.`:null}function Cf(t,e=8){if(t.length<=e)return t.join(", ");const n=t.length-e;return`${t.slice(0,e).join(", ")}, ... (${n} more)`}const If=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${Pt}\\s*:\\s*([^;]+);`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${Pt}\\s*:\\s*([^;]+);`,"g")];function rS(t,e=[]){const n=Nn(t),i=new Map;for(const s of e)i.set(Ef(s.name,s.group,s.location),s.moduleName);const r=[];for(const s of If){s.lastIndex=0;let o;for(o=s.exec(n);o;){const a=s===If[0],c=Number(o[a?1:2]),l=Number(o[a?2:1]),u=o[3]?.trim(),f=o[4],h=o[5].trim(),d=i.get(Ef(f,l,c));r.push(sS({name:f,group:l,binding:c,owner:d?"module":"application",moduleName:d,accessDeclaration:u,resourceType:h})),o=s.exec(n)}}return r.sort((s,o)=>s.group!==o.group?s.group-o.group:s.binding!==o.binding?s.binding-o.binding:s.name.localeCompare(o.name))}function sS(t){const e={name:t.name,group:t.group,binding:t.binding,owner:t.owner,kind:"unknown",moduleName:t.moduleName,resourceType:t.resourceType};if(t.accessDeclaration){const n=t.accessDeclaration.split(",").map(i=>i.trim());if(n[0]==="uniform")return{...e,kind:"uniform",access:"uniform"};if(n[0]==="storage"){const i=n[1]||"read_write";return{...e,kind:i==="read"?"read-only-storage":"storage",access:i}}}return t.resourceType==="sampler"||t.resourceType==="sampler_comparison"?{...e,kind:"sampler",samplerKind:t.resourceType==="sampler_comparison"?"comparison":"filtering"}:t.resourceType.startsWith("texture_storage_")?{...e,kind:"storage-texture",access:aS(t.resourceType),viewDimension:Lf(t.resourceType)}:t.resourceType.startsWith("texture_")?{...e,kind:"texture",viewDimension:Lf(t.resourceType),sampleType:oS(t.resourceType),multisampled:t.resourceType.startsWith("texture_multisampled_")}:e}function Ef(t,e,n){return`${e}:${n}:${t}`}function Lf(t){if(t.includes("cube_array"))return"cube-array";if(t.includes("2d_array"))return"2d-array";if(t.includes("cube"))return"cube";if(t.includes("3d"))return"3d";if(t.includes("2d"))return"2d";if(t.includes("1d"))return"1d"}function oS(t){if(t.startsWith("texture_depth_"))return"depth";if(t.includes("<i32>"))return"sint";if(t.includes("<u32>"))return"uint";if(t.includes("<f32>"))return"float"}function aS(t){return/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(t)?.[1]}function ll(t,e=""){const n=new Map,i=Object.values(t).flatMap(s=>Object.entries(s).map(([o,a])=>`${o.slice(3)}
${a.signature}
${a.header||""}
${a.footer||""}`)),r=new Set(Nn(`${e}
${i.join(`
`)}`).match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(const s of Object.keys(t.vertex)){const o=s.slice(3);t.fragment[`fs:${o}`]&&n.set(o,{vertex:js(`_luma_vertex_target_${o}`,r),fragment:js(`_luma_fragment_target_${o}`,r)})}return n}function cS(t,e,n=ll(e)){if(!n.size)return t;const i=Nn(t),r=new Map,s=/((?:@\w+(?:\([^)]*\))?\s*)*)\bfn\s+([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu;for(let h=s.exec(i);h;h=s.exec(i)){const d=i.indexOf("{",s.lastIndex);let p=d+1,m=1;for(;p<i.length&&m;p++)i[p]==="{"&&m++,i[p]==="}"&&m--;rn(d>=0&&m===0);const g=h[2],b=h.index+h[0].lastIndexOf(g),v=Array.from(i.slice(d+1,p-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu),y=>y[1]);r.set(g,{name:g,start:h.index,end:p,nameStart:b,bodyStart:d,calls:v,stages:new Set,entryStage:/@vertex\b/.test(h[1])?"vertex":/@fragment\b/.test(h[1])?"fragment":void 0}),s.lastIndex=p}function o(h,d){const p=r.get(h);if(!(!p||p.stages.has(d))){p.stages.add(d);for(const m of p.calls)o(n.get(m)?.[d]||m,d)}}for(const h of r.values())h.entryStage&&o(h.name,h.entryStage);for(const h of["vertex","fragment"])for(const d of Object.keys(e[h])){const p=d.slice(3);o(n.get(p)?.[h]||p,h)}const a=new Set;let c=!0;for(;c;){c=!1;for(const h of r.values())!a.has(h.name)&&h.calls.some(d=>n.has(d)||a.has(d))&&(a.add(h.name),c=!0)}const l=new Map,u=new Set(i.match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(const h of a)r.get(h)?.stages.size===2&&l.set(h,{vertex:js(`_luma_vertex_helper_${h}`,u),fragment:js(`_luma_fragment_helper_${h}`,u)});function f(h,d){const p=n.get(h)?.[d];return p||l.get(h)?.[d]||h}for(const h of[...r.values()].reverse()){if(!a.has(h.name))continue;if(!h.stages.size)throw new Error(`Cannot infer WGSL target stage in ${h.name}`);const d=[],p=h.start;for(const m of h.stages){let g=t.slice(p,h.end);const v=[...i.slice(h.bodyStart+1,h.end-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu)];for(const _ of v.reverse()){const x=h.bodyStart+1+_.index-p,w=f(_[1],m);g=g.slice(0,x)+w+g.slice(x+_[1].length)}const y=h.nameStart-p;g=g.slice(0,y)+f(h.name,m)+g.slice(y+h.name.length),d.push(g)}t=t.slice(0,p)+d.join(`
`)+t.slice(h.end)}return t}function js(t,e){let n=t,i=0;for(;e.has(n);)n=`${t}_${++i}`;return e.add(n),n}const ul=`

${Ps}
`;function Bp(t){return function(n){const i={};for(const r of t){const s=r.getUniforms?.(n,i);Object.assign(i,s)}return i}}function Ws(t,e,n,i){for(const r in t){const s=/^(v|f)s:(#)?([\w-]+)$/.exec(r);if(s){const o=s[2],a=s[3],c=o?a==="decl"?n:i:e;c[r]=c[r]||[],c[r].push(...t[r])}else i[r]=i[r]||[],i[r].push(...t[r])}}function Op(t,e,n){let i;switch(e){case"vertex":i=t.vs||"";break;case"fragment":i=t.fs||"";break;case"wgsl":i=t.source||"";break;default:rn(!1)}if(!t.name)throw new Error("Shader module must have a name");Xx(t,e,{log:n});const r=t.name.toUpperCase().replace(/[^0-9a-z]/gi,"_");let s=`// ----- MODULE ${t.name} ---------------

`;return e!=="wgsl"&&(s+=`#define MODULE_${r}
`),s+=`${i}
`,s}const zn="([a-zA-Z_][a-zA-Z0-9_]*)",lS=/^\s*\#\s*if\s+(.+?)\s*(?:\/\/.*)?$/,uS=new RegExp(`^\\s*\\#\\s*ifdef\\s*${zn}\\s*$`),fS=new RegExp(`^\\s*\\#\\s*ifndef\\s*${zn}\\s*(?:\\/\\/.*)?$`),hS=/^\s*\#\s*else\s*(?:\/\/.*)?$/,dS=/^\s*\#\s*endif\s*$/,pS=new RegExp(`^\\s*\\#\\s*ifdef\\s*${zn}\\s*(?:\\/\\/.*)?$`),mS=/^\s*\#\s*endif\s*(?:\/\/.*)?$/;function Ks(t,e){const n=t.split(`
`),i=[],r=[];let s=!0;for(const o of n){const a=o.match(lS),c=o.match(pS)||o.match(uS),l=o.match(fS),u=o.match(hS),f=o.match(mS)||o.match(dS);if(a){const h=gS(a[1],e?.defines||{}),d=s&&h;r.push({parentActive:s,branchTaken:h,active:d}),s=d}else if(c||l){const h=(c||l)?.[1],d=!!e?.defines?.[h],p=c?d:!d,m=s&&p;r.push({parentActive:s,branchTaken:p,active:m}),s=m}else if(u){const h=r[r.length-1];if(!h)throw new Error("Encountered #else without matching #if, #ifdef or #ifndef");h.active=h.parentActive&&!h.branchTaken,h.branchTaken=!0,s=h.active}else f?(r.pop(),s=r.length?r[r.length-1].active:!0):s&&i.push(o)}if(r.length>0)throw new Error("Unterminated conditional block in shader source");return i.join(`
`)}function gS(t,e){const n=t.trim();if(/^[+-]?\d+(?:\.\d+)?$/.test(n))return Number(n)!==0;if(n==="true")return!0;if(n==="false")return!1;const i="(?:[A-Za-z_][A-Za-z0-9_]*|[+-]?\\d+(?:\\.\\d+)?)",r=n.match(new RegExp(`^(${i})\\s*(==|!=|<=|>=|<|>)\\s*(${i})$`));if(r){const l=h=>/^[A-Za-z_]/.test(h)?Number(e[h]??0):Number(h),u=l(r[1]),f=l(r[3]);switch(r[2]){case"==":return u===f;case"!=":return u!==f;case"<=":return u<=f;case">=":return u>=f;case"<":return u<f;case">":return u>f}}const s=n.match(new RegExp(`^!\\s*${zn}$`));if(s)return!e[s[1]];const o=n.match(new RegExp(`^${zn}$`));if(o)return!!e[o[1]];const a=n.match(new RegExp(`^defined\\s*\\(\\s*${zn}\\s*\\)$`));if(a)return e[a[1]]!==void 0;const c=n.match(new RegExp(`^!\\s*defined\\s*\\(\\s*${zn}\\s*\\)$`));if(c)return e[c[1]]===void 0;throw new Error(`Unsupported #if expression "${t}"`)}function yS(t,e){const n=[];for(const[i,r]of Object.entries(e))vS(t,i),n.push(`in ${fl(r)} ${i};`);return n.join(`
`)}function bS(t,e,n){const i=Object.entries(n);if(i.length===0)return{source:t,declarations:"",initialization:""};const r=_S(t,e),s=t.slice(r.openParenthesis+1,r.closeParenthesis),o=xS(t,s),a=new Set(o.locations),c=[],l=[],u=[];for(const[m,g]of i){if(o.names.has(m)||MS(t,m))throw new Error(`ShaderPlugin vertex input "${m}" conflicts with an existing WGSL shader input or variable`);const b=TS(a);a.add(b);const v=`_luma_${m}`;c.push(`@location(${b}) ${v}: ${g}`),l.push(`var<private> ${m}: ${g};`),u.push(`${m} = ${v};`)}const f=s.trim()?`,
  `:`
  `,h=s.trim()?"":`
`,d=`${s}${f}${c.join(`,
  `)}${h}`;return{source:t.slice(0,r.openParenthesis+1)+d+t.slice(r.closeParenthesis),declarations:l.join(`
`),initialization:u.join(`
`)}}function fl(t){const{primitiveType:e,components:n}=Ii.getAttributeShaderTypeInfo(t),i=e==="i32"?"int":e==="u32"?"uint":"float";return n===1?i:`${i==="int"?"i":i==="uint"?"u":""}vec${n}`}function vS(t,e){const n=So(e);if(new RegExp(`\\b(?:in|attribute)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${n}\\s*(?:\\[|;)`).test(t))throw new Error(`ShaderPlugin vertex input "${e}" conflicts with an existing GLSL input`)}function _S(t,e){const i=new RegExp(`\\bfn\\s+${So(e)}\\s*\\(`,"g").exec(t);if(!i)throw new Error(`ShaderPlugin vertex inputs require WGSL vertex entry point "${e}"`);const r=t.indexOf("(",i.index),s=Fp(t,r,"(",")");if(s<0)throw new Error(`Unable to parse WGSL vertex entry point "${e}" parameters`);return{openParenthesis:r,closeParenthesis:s}}function xS(t,e){const n=Rf(e),i=new Set(Pf(e)),r=SS(e);for(const s of r){const o=wS(t,s);if(o!==null){n.push(...Rf(o));for(const a of Pf(o))i.add(a)}}return{locations:n,names:i}}function Rf(t){const e=[],n=/@location\s*\(\s*(\d+)\s*\)/g;let i=n.exec(t);for(;i;)e.push(Number(i[1])),i=n.exec(t);return e}function Pf(t){const e=[],n=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm;let i=n.exec(t);for(;i;)e.push(i[1]),i=n.exec(t);return e}function SS(t){const e=[],n=/:\s*([A-Za-z_][\w]*)\b/g;let i=n.exec(t);for(;i;)e.push(i[1]),i=n.exec(t);return e}function wS(t,e){const i=new RegExp(`\\bstruct\\s+${So(e)}\\s*\\{`,"g").exec(t);if(!i)return null;const r=t.indexOf("{",i.index),s=Fp(t,r,"{","}");return s<0?null:t.slice(r+1,s)}function MS(t,e){const n=So(e),i=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${n}\\b`,"g");let r=i.exec(t);for(;r;){if(AS(t,r.index)===0)return!0;r=i.exec(t)}return!1}function TS(t){let e=0;for(;t.has(e);)e++;return e}function Fp(t,e,n,i){let r=0,s=0,o=!1;for(let a=e;a<t.length;a++){const c=t[a],l=t[a+1];if(o){c===`
`&&(o=!1);continue}if(s>0){c==="/"&&l==="*"?(s++,a++):c==="*"&&l==="/"&&(s--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){s=1,a++;continue}if(c===n&&r++,c===i&&--r===0)return a}return-1}function AS(t,e){let n=0,i=0,r=!1;for(let s=0;s<e;s++){const o=t[s],a=t[s+1];if(r){o===`
`&&(r=!1);continue}if(i>0){o==="/"&&a==="*"?(i++,s++):o==="*"&&a==="/"&&(i--,s++);continue}o==="/"&&a==="/"?(r=!0,s++):o==="/"&&a==="*"?(i=1,s++):o==="{"?n++:o==="}"&&n--}return n}function So(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function CS(t,e,n){const i=[],r=[];for(const[s,o]of Object.entries(n)){$S(t,s);const a=o.interpolation==="flat"?"flat ":"",c=e==="vertex"?"out":"in";i.push(`${a}${c} ${fl(o.type)} ${s};`),e==="vertex"&&r.push(`${s} = ${VS(o.type)};`)}return{declarations:i.join(`
`),initialization:r.join(`
`)}}function IS(t,e,n,i){const r=Object.entries(i);if(r.length===0)return{source:t,declarations:"",vertexInitialization:"",fragmentInitialization:""};let s=t,o=ms(s,e,"vertex");const a=ES(s,o);let c=ms(s,n,"fragment");const l=LS(s,c),u=ca(s,a),f=l?ca(s,l.type):null,h=new Set([...gs(o.parameters),...gs(u.body),...gs(c.parameters),...gs(f?.body||"")]),d=new Set([...la(u.body),...la(f?.body||""),...la(c.parameters)]),p=[],m=[],g=[],b=[],v=[];for(const[x,w]of r){if(h.has(x)||DS(s,x))throw new Error(`ShaderPlugin varying "${x}" conflicts with existing WGSL stage I/O or a module variable`);const T=US(d);d.add(T);const C=w.interpolation==="flat"?" @interpolate(flat)":"";if(p.push(`  @location(${T})${C} ${x}: ${w.type},`),g.push(`var<private> ${x}: ${w.type};`),b.push(`${x} = ${kS(w.type)};`),l)v.push(`${x} = ${l.name}.${x};`);else{const L=`_luma_${x}`;if(h.has(L))throw new Error(`ShaderPlugin varying "${x}" conflicts with a generated fragment parameter`);m.push(`@location(${T})${C} ${L}: ${w.type}`),v.push(`${x} = ${L};`)}}RS(s,a,o.openBrace,o.closeBrace),s=PS(s,a,o,r.map(([x])=>x)),o=ms(s,e,"vertex"),s=NS(s,o,r.map(([x])=>x));const _=(!l||a===l.type?[a]:[a,l.type]).map(x=>ca(s,x).closeBrace).sort((x,w)=>w-x);for(const x of _)s=s.slice(0,x)+`${p.join(`
`)}
`+s.slice(x);if(c=ms(s,n,"fragment"),m.length){let x=c.parameters;const w=Nn(x).trimEnd();if(w.trim()&&!w.endsWith(",")){const T=w.length;x=`${x.slice(0,T)},${x.slice(T)}`}s=s.slice(0,c.openParenthesis+1)+x+`
  `+m.join(`,
  `)+`
`+s.slice(c.closeParenthesis)}return{source:s,declarations:g.join(`
`),vertexInitialization:b.join(`
`),fragmentInitialization:v.join(`
`)}}function ms(t,e,n){const r=new RegExp(`\\bfn\\s+${Ni(e)}\\s*\\(`,"g").exec(t);if(!r)throw new Error(`ShaderPlugin interStageVariables require WGSL ${n} entry point "${e}"`);const s=t.indexOf("(",r.index),o=qs(t,s,"(",")"),a=t.indexOf("{",o),c=qs(t,a,"{","}");if(o<0||a<0||c<0)throw new Error(`Unable to parse WGSL ${n} entry point "${e}"`);return{openParenthesis:s,closeParenthesis:o,openBrace:a,closeBrace:c,parameters:t.slice(s+1,o)}}function ES(t,e){const n=t.slice(e.closeParenthesis+1,e.openBrace),i=/->\s*([A-Za-z_][\w]*)\s*$/.exec(n.trim());if(!i||hl(t,i[1])===null)throw new Error("ShaderPlugin interStageVariables require the WGSL vertex entry point to return a named struct");return i[1]}function LS(t,e){const n=[];for(const i of FS(Nn(e.parameters),",")){const r=/(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:\s*([A-Za-z_][\w]*)\s*$/.exec(i.trim());r&&hl(t,r[2])&&n.push({name:r[1],type:r[2]})}if(n.length>1)throw new Error(`ShaderPlugin interStageVariables require exactly one named WGSL fragment input struct; found ${n.length}`);return n[0]||null}function ca(t,e){const n=hl(t,e);if(!n)throw new Error(`Unable to find WGSL stage I/O struct "${e}"`);return n}function hl(t,e){const i=new RegExp(`\\bstruct\\s+${Ni(e)}\\s*\\{`,"g").exec(t);if(!i)return null;const r=t.indexOf("{",i.index),s=qs(t,r,"{","}");return s<0?null:{openBrace:r,closeBrace:s,body:t.slice(r+1,s)}}function RS(t,e,n,i){const r=new RegExp(`\\b${Ni(e)}\\s*\\(`,"g");let s=r.exec(t);for(;s;){if(s.index<n||s.index>i)throw new Error(`ShaderPlugin varying output struct "${e}" is constructed outside the selected vertex entry point`);s=r.exec(t)}}function PS(t,e,n,i){const r=new RegExp(`\\b${Ni(e)}\\s*\\(`,"g"),s=[];let o=r.exec(t);for(;o;){if(o.index>n.openBrace&&o.index<n.closeBrace){const a=t.indexOf("(",o.index),c=qs(t,a,"(",")");if(c<0||c>n.closeBrace)throw new Error(`Unable to parse WGSL output constructor "${e}"`);s.push({openParenthesis:a,closeParenthesis:c})}o=r.exec(t)}for(const a of s.sort((c,l)=>l.closeParenthesis-c.closeParenthesis)){const l=t.slice(a.openParenthesis+1,a.closeParenthesis).trim()?", ":"";t=t.slice(0,a.closeParenthesis)+l+i.join(", ")+t.slice(a.closeParenthesis)}return t}function NS(t,e,n){const i=BS(t,e.openBrace+1,e.closeBrace);for(let r=i.length-1;r>=0;r--){const s=i[r],o=t.slice(s.expressionStart,s.semicolon).trim();if(!o)throw new Error("ShaderPlugin varying vertex entry point cannot use an empty return");const a=`_luma_vertexOutput${r}`,c=n.map(u=>`${a}.${u} = ${u};`).join(`
`),l=`{
var ${a} = ${o};
${c}
return ${a};
}`;t=t.slice(0,s.start)+l+t.slice(s.semicolon+1)}return t}function BS(t,e,n){const i=[];let r=e;for(;r<n;)if(r=dl(t,r,n),t.slice(r,r+6)==="return"&&!/[A-Za-z0-9_]/.test(t[r+6]||"")){const s=r+6,o=OS(t,s,n);if(o<0)throw new Error("Unable to parse WGSL return statement in selected vertex entry point");i.push({start:r,expressionStart:s,semicolon:o}),r=o+1}else r++;return i}function OS(t,e,n){let i=0,r=0;for(let s=e;s<n;s++){const o=dl(t,s,n);if(o!==s){s=o-1;continue}const a=t[s];if(a==="("&&i++,a===")"&&i--,a==="["&&r++,a==="]"&&r--,a===";"&&i===0&&r===0)return s}return-1}function dl(t,e,n){let i=e;if(t[i]==="/"&&t[i+1]==="/"){const r=t.indexOf(`
`,i+2);return r<0||r>n?n:r+1}if(t[i]==="/"&&t[i+1]==="*"){let r=1;for(i+=2;i<n&&r>0;)t[i]==="/"&&t[i+1]==="*"?(r++,i+=2):t[i]==="*"&&t[i+1]==="/"?(r--,i+=2):i++}return i}function FS(t,e){const n=[];let i=0,r=0,s=0;for(let o=0;o<t.length;o++){const a=t[o];a==="("&&r++,a===")"&&r--,a==="<"&&s++,a===">"&&s--,a===e&&r===0&&s===0&&(n.push(t.slice(i,o)),i=o+1)}return n.push(t.slice(i)),n}function la(t){const e=[],n=/@location\s*\(\s*(\d+)\s*\)/g;let i=n.exec(t);for(;i;)e.push(Number(i[1])),i=n.exec(t);return e}function gs(t){const e=[],n=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm;let i=n.exec(t);for(;i;)e.push(i[1]),i=n.exec(t);return e}function DS(t,e){const n=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${Ni(e)}\\b`,"g");let i=n.exec(t);for(;i;){if(GS(t,i.index)===0)return!0;i=n.exec(t)}return!1}function US(t){let e=0;for(;t.has(e);)e++;return e}function VS(t){const{primitiveType:e,components:n}=Ii.getAttributeShaderTypeInfo(t),i=e==="u32"?"0u":e==="i32"?"0":"0.0";return n===1?i:`${fl(t)}(${i})`}function kS(t){const{primitiveType:e,components:n}=Ii.getAttributeShaderTypeInfo(t),i=`${e}(0)`;return n===1?i:`${t}(${i})`}function $S(t,e){if(new RegExp(`\\b(?:flat\\s+|smooth\\s+)?(?:in|out|varying)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${Ni(e)}\\s*(?:\\[|;)`).test(t))throw new Error(`ShaderPlugin varying "${e}" conflicts with existing GLSL stage I/O`)}function qs(t,e,n,i){let r=0,s=0,o=!1;for(let a=e;a<t.length;a++){const c=t[a],l=t[a+1];if(o){c===`
`&&(o=!1);continue}if(s>0){c==="/"&&l==="*"?(s++,a++):c==="*"&&l==="/"&&(s--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){s=1,a++;continue}if(c===n&&r++,c===i&&--r===0)return a}return-1}function GS(t,e){let n=0;for(let i=0;i<e;i++){const r=dl(t,i,e);if(r!==i){i=r-1;continue}t[i]==="{"&&n++,t[i]==="}"&&n--}return n}function Ni(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Dp(t,e,n="glsl"){let i="";for(const r in t){const s=t[r],o=s.returnType||"void",a=n==="wgsl"?"fn":o,c=n==="wgsl"&&o!=="void"?` -> ${o}`:"";if(i+=`${a} ${s.signature}${c} {
`,s.header&&(i+=`  ${s.header}`),e[r]){const l=e[r];l.sort((u,f)=>u.order-f.order);for(const u of l)i+=`  ${u.injection}
`}s.footer&&(i+=`  ${s.footer}`),i+=`}
`}return i}function pl(t,e=[],n="glsl"){const i={vertex:{},fragment:{}};for(const r of t){const s=r[n];if(s){const o=r.stage==="vertex"?"vs":"fs";i[r.stage][`${o}:${r.name}`]={...s,signature:`${r.name}(${s.parameters})`}}}for(const r of e){const s=pl([r],[],n);for(const o of["vertex","fragment"])for(const[a,c]of Object.entries(s[o])){const l=i[o][a];if(l&&(l.signature!==c.signature||(l.returnType||"void")!==(c.returnType||"void")))throw new Error(`Conflicting ShaderPlugin injection target ${a}`);i[o][a]=l||c}}return i}function zS(t,e){return!!(e.startsWith("vs:")?t.vertex:t.fragment)[e]}function Up(t,e,n){const i=n==="vertex"?"vs:":n==="fragment"?"fs:":null;for(const r in e)if(!(i&&!r.startsWith(i))&&!zS(t,r)){const s=[...new Set(e[r].map(o=>o.pluginName).filter(Boolean))];throw new Error(`Unknown shader injection target ${r}${s.length?` (plugins: ${s.join(", ")})`:""}`)}}const wr=100;function HS(t){const e=Ti(t.modules||[]),{source:n,bindingAssignments:i}=jS(t.platformInfo,{...t,source:t.source,stage:"vertex",modules:e});return{source:n,getUniforms:Bp(e),bindingAssignments:i}}function jS(t,e){const{source:n,stage:i,modules:r,defines:s={},injectionTargets:o=[],inject:a={},pluginInjections:c={},pluginVertexInputs:l={},pluginInterStageVariables:u={},vertexEntryPoint:f="vertexMain",fragmentEntryPoint:h="fragmentMain",log:d}=e;rn(typeof n=="string","shader source must be a string");const p=Ks(n,{defines:s}),m=bS(p,f,l),g=IS(m.source,f,h,u),b=g.source;let v="";const y=pl(o,e.pluginInjectionTargets,"wgsl"),_={},x={},w={};Ws(c,_,x,w);const T=Array.isArray(a)?ol(a,"wgsl"):{};Ws(T,_,x,w);const C=Array.isArray(a)?{}:a;for(const E in C){const R=typeof C[E]=="string"?{injection:C[E],order:0}:C[E],F=/^(v|f)s:(#)?([\w-]+)$/.exec(E);if(F){const M=F[2],I=F[3];M?I==="decl"?x[E]=[...x[E]||[],R]:w[E]=[...w[E]||[],R]:_[E]=[..._[E]||[],R]}else w[E]=[...w[E]||[],R]}WS(m.declarations,m.initialization,x,w),KS(g,x,w),Up(y,_);const L=r.map(E=>({module:E,source:Ks(Op(E,"wgsl",d),{defines:s})})),P=ZS(b),N=YS(P.source),O=tw(L,e._bindingRegistry,N),B=[],G=L.map(({module:E,source:R})=>{const F=JS(R,E,{usedBindingsByGroup:N,bindingRegistry:e._bindingRegistry,reservedBindingKeysByGroup:O});return B.push(...F.bindingAssignments),{module:E,source:F.source}});for(const{module:E,source:R}of G)d&&Pp(E,b,d),v+=R;v+=ul,v=Hs(v,i,qS(x),!1,"wgsl",{vertex:f,fragment:h});const A=ll(y,[v,P.source,...Object.values(_).flat().map(E=>E.injection),...Object.values(w).flat().map(E=>E.injection)].join(`
`));return v+=XS(y,_,A),v+=sw(B),v+=P.source,v=Hs(v,i,w,!1,"wgsl",{vertex:f,fragment:h}),v=cS(v,y,A),rw(v),{source:v,bindingAssignments:B}}function WS(t,e,n,i){t&&(n["vs:#decl"]=n["vs:#decl"]||[],n["vs:#decl"].push({injection:t,order:Number.MIN_SAFE_INTEGER})),e&&(i["vs:#main-start"]=i["vs:#main-start"]||[],i["vs:#main-start"].push({injection:e,order:Number.MIN_SAFE_INTEGER}))}function KS(t,e,n){t.declarations&&(e["vs:#decl"]=e["vs:#decl"]||[],e["vs:#decl"].push({injection:t.declarations,order:Number.MIN_SAFE_INTEGER})),t.vertexInitialization&&(n["vs:#main-start"]=n["vs:#main-start"]||[],n["vs:#main-start"].push({injection:t.vertexInitialization,order:Number.MIN_SAFE_INTEGER})),t.fragmentInitialization&&(n["fs:#main-start"]=n["fs:#main-start"]||[],n["fs:#main-start"].push({injection:t.fragmentInitialization,order:Number.MIN_SAFE_INTEGER}))}function qS(t){const e=[...t["vs:#decl"]||[],...t["fs:#decl"]||[]];return e.length?{"vs:#decl":e}:{}}function XS(t,e,n=ll(t)){return["vertex","fragment"].map(i=>{const r=Object.fromEntries(Object.entries(t[i]).map(([s,o])=>{const a=s.slice(3),c=n.get(a)?.[i]||a;return[s,{...o,signature:c+o.signature.slice(a.length)}]}));return Dp(r,e,"wgsl")}).join("")}function YS(t){const e=new Map;for(const n of Pi(t,dx)){const i=Number(n.bindingToken),r=Number(n.groupToken);ml(r,i,n.name),Ai(e,r,i,`application binding "${n.name}"`)}return e}function ZS(t){const e=Pi(t,tc),n=new Map;for(const s of e){if(s.bindingToken==="auto")continue;const o=Number(s.bindingToken),a=Number(s.groupToken);ml(a,o,s.name),Ai(n,a,o,`application binding "${s.name}"`)}const i={sawSupportedBindingDeclaration:e.length>0},r=Tp(t,tc,s=>ew(s,n,i));if(Ap(t)&&!i.sawSupportedBindingDeclaration)throw new Error('Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.');return{source:r}}function JS(t,e,n){const i=[],s={sawSupportedBindingDeclaration:Pi(t,Sr).length>0,nextHintedBindingLocation:typeof e.firstBindingSlot=="number"?e.firstBindingSlot:null},o=Tp(t,Sr,a=>QS(a,{module:e,context:n,bindingAssignments:i,relocationState:s}));if(Ap(t)&&!s.sawSupportedBindingDeclaration)throw new Error(`Unsupported @binding(auto) declaration form in module "${e.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:o,bindingAssignments:i}}function QS(t,e){const{module:n,context:i,bindingAssignments:r,relocationState:s}=e,{match:o,bindingToken:a,groupToken:c,name:l}=t,u=Number(c);if(a==="auto"){const d=Xs(u,n.name,l),p=i.bindingRegistry?.get(d),m=p!==void 0?p:nw(u,i.usedBindingsByGroup,n.name,s.nextHintedBindingLocation??void 0,i.bindingRegistry);return rc(n.name,u,m,l),p!==void 0&&Nf(i.reservedBindingKeysByGroup,u,m,d)?(r.push({moduleName:n.name,name:l,group:u,location:m}),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${m})`)):(Ai(i.usedBindingsByGroup,u,m,`module "${n.name}" binding "${l}"`),i.bindingRegistry?.set(d,m),r.push({moduleName:n.name,name:l,group:u,location:m}),s.nextHintedBindingLocation!==null&&p===void 0&&(s.nextHintedBindingLocation=m+1),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${m})`))}const f=Number(a);rc(n.name,u,f,l);const h=Xs(u,n.name,l);return Nf(i.reservedBindingKeysByGroup,u,f,h)||Ai(i.usedBindingsByGroup,u,f,`module "${n.name}" binding "${l}"`),r.push({moduleName:n.name,name:l,group:u,location:f}),o}function ew(t,e,n){const{match:i,bindingToken:r,groupToken:s,name:o}=t,a=Number(s);if(r==="auto"){const c=iw(a,e);return ml(a,c,o),Ai(e,a,c,`application binding "${o}"`),i.replace(/@binding\(\s*auto\s*\)/,`@binding(${c})`)}return n.sawSupportedBindingDeclaration=!0,i}function tw(t,e,n){const i=new Map,r=[];function s(o,a,c,l){Ai(n,o,a,l);const u=i.get(o)||new Map;u.set(a,c),i.set(o,u)}for(const{module:o,source:a}of t)for(const c of Pi(a,Sr)){const l=Number(c.groupToken);if(c.bindingToken==="auto"){r.push({module:o,name:c.name,group:l});continue}const u=Number(c.bindingToken);rc(o.name,l,u,c.name),s(l,u,Xs(l,o.name,c.name),`module "${o.name}" binding "${c.name}"`)}for(const{module:o,name:a,group:c}of r){const l=Xs(c,o.name,a),u=e?.get(l);u!==void 0&&s(c,u,l,`registered module binding "${l}"`)}return i}function Nf(t,e,n,i){const r=t.get(e);if(!r)return!1;const s=r.get(n);if(!s)return!1;if(s!==i)throw new Error(`Registered module binding "${i}" collided with "${s}": group ${e}, binding ${n}.`);return r.delete(n),!0}function ml(t,e,n){if(t===0&&e>=wr)throw new Error(`Application binding "${n}" in group 0 uses reserved binding ${e}. Application-owned explicit group-0 bindings must stay below ${wr}.`)}function rc(t,e,n,i){if(e===0&&n<wr)throw new Error(`Module "${t}" binding "${i}" in group 0 uses reserved application binding ${n}. Module-owned explicit group-0 bindings must be ${wr} or higher.`)}function Ai(t,e,n,i){const r=t.get(e)||new Set;if(r.has(n))throw new Error(`Duplicate WGSL binding assignment for ${i}: group ${e}, binding ${n}.`);r.add(n),t.set(e,r)}function nw(t,e,n,i,r){const s=e.get(t)||new Set,o=new Set,a=`${t}:`,c=`${a}${n}:`;for(const[u,f]of r||[])u.startsWith(c)&&o.add(f);let l=i??(t===0?wr:s.size>0?Math.max(...s)+1:0);for(;s.has(l)||o.has(l);)l++;for(const[u,f]of r||[])f===l&&u.startsWith(a)&&r?.delete(u);return l}function iw(t,e){const n=e.get(t)||new Set;let i=0;for(;n.has(i);)i++;return i}function rw(t){const e=mx(t,Sr);if(!e)return;const n=ow(t,e.index);throw n?new Error(`Unresolved @binding(auto) for module "${n}" binding "${e.name}" remained in assembled WGSL source.`):aw(t,e.index)?new Error(`Unresolved @binding(auto) for application binding "${e.name}" remained in assembled WGSL source.`):new Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${cw(e.match)}".`)}function sw(t){if(t.length===0)return"";let e=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(const n of t)e+=`// ${n.moduleName}.${n.name} -> @group(${n.group}) @binding(${n.location})
`;return e+=`
`,e}function Xs(t,e,n){return`${t}:${e}:${n}`}function ow(t,e){const n=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm;let i,r;for(r=n.exec(t);r&&r.index<=e;)i=r[1],r=n.exec(t);return i}function aw(t,e){const n=t.indexOf(ul);return n>=0?e>n:!0}function cw(t){return t.replace(/\s+/g," ").trim()}function lw(t,e){return{name:uw(t,e),language:"glsl",version:fw(t)}}function uw(t,e="unnamed"){const i=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(t);return i?i[1]:e}function fw(t){let e=100;const n=t.match(/[^\s]+/g);if(n&&n.length>=2&&n[0]==="#version"){const i=parseInt(n[1],10);Number.isFinite(i)&&(e=i)}if(e!==100&&e!==300)throw new Error(`Invalid GLSL version ${e}`);return e}function hw(t){switch(t?.gpu.toLowerCase()){case"apple":return`#define APPLE_GPU
// Apple optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"nvidia":return`#define NVIDIA_GPU
// Nvidia optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
`;case"intel":return`#define INTEL_GPU
// Intel optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Intel's built-in 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"amd":return`#define AMD_GPU
`;default:return`#define DEFAULT_GPU
// Prevent driver from optimizing away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Headless Chrome's software shader 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// If the GPU doesn't have full 32 bits precision, will causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`}}function dw(t,e){if(Number(t.match(/^#version[ \t]+(\d+)/m)?.[1]||100)!==300)throw new Error("luma.gl v9 only supports GLSL 3.00 shader sources");switch(e){case"vertex":return t=Bf(t,pw),t;case"fragment":return t=Bf(t,mw),t;default:throw new Error(e)}}const Vp=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,"textureLod("],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,"texture("]],pw=[...Vp,[sc("attribute"),"in $1"],[sc("varying"),"out $1"]],mw=[...Vp,[sc("varying"),"in $1"]];function Bf(t,e){for(const[n,i]of e)t=t.replace(n,i);return t}function sc(t){return new RegExp(`\\b${t}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,"g")}const gw=`precision highp float;
`;function yw(t){const{vs:e,fs:n}=t,i=Ti(t.modules||[]);return{vs:Of(t.platformInfo,{...t,source:e,stage:"vertex",modules:i}),fs:Of(t.platformInfo,{...t,source:n,stage:"fragment",modules:i}),getUniforms:Bp(i)}}function Of(t,e){const{source:n,stage:i,language:r="glsl",modules:s,defines:o={},injectionTargets:a=[],inject:c={},pluginInjections:l={},pluginVertexInputs:u={},pluginInterStageVariables:f={},prologue:h=!0,log:d}=e;rn(typeof n=="string","shader source must be a string");const p=r==="glsl"?lw(n).version:-1,m=t.shaderLanguageVersion,g=p===100?"#version 100":"#version 300 es",v=n.split(`
`).slice(1).join(`
`),y={};s.forEach(O=>{Object.assign(y,O.defines)}),Object.assign(y,o);let _="";switch(r){case"wgsl":break;case"glsl":_=h?`${g}

// ----- PROLOGUE -------------------------
${`#define SHADER_TYPE_${i.toUpperCase()}`}

${hw(t)}
${i==="fragment"?gw:""}

// ----- APPLICATION DEFINES -------------------------

${bw(y)}

`:`${g}
`;break}const x=pl(a,e.pluginInjectionTargets,"glsl"),w={},T={},C={};Ws(l,w,T,C);const L=Array.isArray(c)?ol(c,"glsl"):{};Ws(L,w,T,C);const P=Array.isArray(c)?{}:c;for(const O in P){const B=typeof P[O]=="string"?{injection:P[O],order:0}:P[O],G=/^(v|f)s:(#)?([\w-]+)$/.exec(O);if(G){const A=G[2],E=G[3];A?E==="decl"?T[O]=[...T[O]||[],B]:C[O]=[...C[O]||[],B]:w[O]=[...w[O]||[],B]}else C[O]=[...C[O]||[],B]}if(i==="vertex"){const O=yS(v,u);O&&(_+=`${O}
`)}const N=CS(v,i,f);N.declarations&&(_+=`${N.declarations}
`),N.initialization&&(C["vs:#main-start"]=C["vs:#main-start"]||[],C["vs:#main-start"].push({injection:N.initialization,order:Number.MIN_SAFE_INTEGER}));for(const O of s){d&&Pp(O,v,d);const B=Op(O,i,d);_+=B}return Up(x,w,i),_+="// ----- MAIN SHADER SOURCE -------------------------",_+=ul,_=Hs(_,i,T),_+=Dp(x[i],w),_+=v,_=Hs(_,i,C),r==="glsl"&&p!==m&&(_=dw(_,i)),r==="glsl"&&Yx(_,i,d),_.trim()}function bw(t={}){let e="";for(const n in t){const i=t[n];(i||Number.isFinite(i))&&(e+=`#define ${n.toUpperCase()} ${t[n]}
`)}return e}class kp{_shaderTranspilers=new Map;_injectionTargets=[];_defaultModules=[];addShaderTranspiler(e){this._shaderTranspilers.set(e.sourceLanguage,e)}removeShaderTranspiler(e){this._shaderTranspilers.delete(e)}_transpileShader(e,n,i,r){const s=e.sourceLanguage||this.shaderLanguage;if(s===this.shaderLanguage)return rn(!Ti(n).some(h=>h.sourceLanguage&&h.sourceLanguage!==this.shaderLanguage)),{code:i||"",modules:n};const o=this._shaderTranspilers.get(s);rn(o);const a=Ti(n);rn(!a.some(h=>h.sourceLanguage&&h.sourceLanguage!==s&&h.sourceLanguage!==this.shaderLanguage));const c=a.filter(h=>h.sourceLanguage===s).map(h=>h.source||"").join(`
`),l={vertex:e.vertexEntryPoint,fragment:e.fragmentEntryPoint,compute:e.computeEntryPoint},u=i==null?{code:""}:o.transpile({source:[c,i].filter(Boolean).join(`
`),target:this.shaderLanguage,stage:r,entryPoints:l,platformInfo:e.platformInfo}),f=a.map(h=>({...h,dependencies:void 0,...h.sourceLanguage===s?{source:void 0,vs:void 0,fs:void 0}:{}}));return{...u,modules:f}}addDefaultModule(e){this._defaultModules.find(n=>n.name===(typeof e=="string"?e:e.name))||this._defaultModules.push(e)}removeDefaultModule(e){const n=typeof e=="string"?e:e.name;this._defaultModules=this._defaultModules.filter(i=>i.name!==n)}addShaderInjectionTarget(e){this._injectionTargets.push(e)}resetShaderInjectionTargets(){this._injectionTargets.length=0}_getModuleList(e=[]){const n=new Array(this._defaultModules.length+e.length),i={};let r=0;for(let s=0,o=this._defaultModules.length;s<o;++s){const a=this._defaultModules[s],c=a.name;n[r++]=a,i[c]=!0}for(let s=0,o=e.length;s<o;++s){const a=e[s],c=a.name;i[c]||(n[r++]=a,i[c]=!0)}return n.length=r,sl(n),n}}class vw extends kp{shaderLanguage="glsl";assembleGLSLShaderPair(e){const n=this._getModuleList(e.modules),i=[...this._injectionTargets,...e.injectionTargets||[]],r=this._transpileShader(e,n,e.vs,"vertex"),s=this._transpileShader(e,n,e.fs,"fragment");return{...yw({...e,vs:r.code,fs:e.fs==null?void 0:s.code,modules:r.modules,injectionTargets:i}),modules:n}}}class Ys extends kp{shaderLanguage="wgsl";_wgslBindingRegistry=new Map;assembleWGSLShader(e){const n=this._getModuleList(e.modules),i=[...this._injectionTargets,...e.injectionTargets||[]],r=this._transpileShader(e,n,e.source,e.shaderStage??(e.computeEntryPoint?"compute":void 0)),s={vertex:r.entryPoints?.vertex??e.vertexEntryPoint,fragment:r.entryPoints?.fragment??e.fragmentEntryPoint,compute:r.entryPoints?.compute??e.computeEntryPoint},o=Ys.getShaderPreprocessorDefines(e,n),a=e.platformInfo.shaderLanguage==="wgsl"&&r.code?Ks(r.code,{defines:o}):r.code,{source:c,getUniforms:l,bindingAssignments:u}=HS({...e,source:a,vertexEntryPoint:s.vertex,fragmentEntryPoint:s.fragment,defines:o,_bindingRegistry:this._wgslBindingRegistry,modules:r.modules,injectionTargets:i}),f=e.platformInfo.shaderLanguage==="wgsl"?Ks(c,{defines:o}):c;return{source:f,entryPoints:s,getUniforms:l,modules:n,bindingAssignments:u,bindingTable:rS(f,u),shaderLayout:gx(f,{vertexEntryPoint:s.vertex,scanVertexAttributes:e.scanVertexAttributes})}}static getShaderPreprocessorDefines(e,n){return{...Ys.getPlatformPreprocessorDefines(e.platformInfo),...n.reduce((i,r)=>(Object.assign(i,r.defines),i),{}),...e.defines}}static getPlatformPreprocessorDefines(e){const n=e.limits||{};return{LUMA_SUPPORTS_VERTEX_STORAGE_BUFFERS:e.type==="webgpu"&&(n.maxStorageBuffersInVertexStage||0)>0,LUMA_FP32_TAN_PRECISION_WORKAROUND:e.type==="webgpu"&&e.gpu.toLowerCase()!=="nvidia"&&e.gpu.toLowerCase()!=="amd",LUMA_FP64_INTEGER_ARITHMETIC:e.type==="webgpu"&&e.gpu.toLowerCase()==="apple"}}}function $p(t,e=!0){return t??e}function gl(t=[0,0,0],e=!0){if(xw(t)&&t.length===3)return t;const n=_w(t,e)?255:1;return[t[0]/n,t[1]/n,t[2]/n]}function _w(t,e){return Array.isArray(t)?e:"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}function xw(t){const e=Object.prototype.toString.call(t);return ArrayBuffer.isView(t)&&(e==="[object Float16Array]"||e==="[object Float32Array]"||e==="[object Float64Array]")}const Ff={name:"normalTransform",vs:`
vec3 normalTransform_direction(mat3 transform, vec3 normal) {
  mat3 cofactors = mat3(
    cross(transform[1], transform[2]),
    cross(transform[2], transform[0]),
    cross(transform[0], transform[1])
  );
  vec3 direction = cofactors * normal;
  return dot(transform[0], cofactors[0]) < 0.0 ? -direction : direction;
}
`,source:`
fn normalTransform_direction(transform: mat3x3f, normal: vec3f) -> vec3f {
  let cofactors = mat3x3f(
    cross(transform[1], transform[2]),
    cross(transform[2], transform[0]),
    cross(transform[0], transform[1])
  );
  let direction = cofactors * normal;
  return select(direction, -direction, dot(transform[0], cofactors[0]) < 0.0);
}
`},hn=64,Sw=`
struct skinUniforms {
  jointMatrix: array<mat4x4<f32>, ${hn}>,
};

@group(0) @binding(auto) var<uniform> skin: skinUniforms;

#ifdef HAS_INSTANCED_SKIN
@group(0) @binding(auto) var<storage, read> skinJointMatrices: array<mat4x4<f32>>;

fn getInstancedSkinMatrix(
  weights: vec4f,
  joints: vec4u,
  instanceIndex: u32,
  jointsPerInstance: u32
) -> mat4x4<f32> {
  let firstJoint = instanceIndex * jointsPerInstance;
  return (weights.x * skinJointMatrices[firstJoint + joints.x])
       + (weights.y * skinJointMatrices[firstJoint + joints.y])
       + (weights.z * skinJointMatrices[firstJoint + joints.z])
       + (weights.w * skinJointMatrices[firstJoint + joints.w]);
}
#else
#ifdef HAS_LARGE_SKIN
@group(0) @binding(auto) var<storage, read> skinJointMatrices: array<mat4x4<f32>>;
#endif
#endif

fn getSkinMatrix(weights: vec4f, joints: vec4u) -> mat4x4<f32> {
#ifdef HAS_LARGE_SKIN
  return (weights.x * skinJointMatrices[joints.x])
       + (weights.y * skinJointMatrices[joints.y])
       + (weights.z * skinJointMatrices[joints.z])
       + (weights.w * skinJointMatrices[joints.w]);
#else
  return (weights.x * skin.jointMatrix[joints.x])
       + (weights.y * skin.jointMatrix[joints.y])
       + (weights.z * skin.jointMatrix[joints.z])
       + (weights.w * skin.jointMatrix[joints.w]);
#endif
}
`,ww=`
layout(std140) uniform skinUniforms {
  mat4 jointMatrix[SKIN_MAX_JOINTS];
} skin;

#ifdef HAS_INSTANCED_SKIN
uniform highp sampler2D skinJointMatrices;

mat4 getInstancedJointMatrix(uint jointIndex, uint instanceIndex) {
  int firstColumn = int(jointIndex * 4u);
  int row = int(instanceIndex);
  return mat4(
    texelFetch(skinJointMatrices, ivec2(firstColumn, row), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 1, row), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 2, row), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 3, row), 0)
  );
}

mat4 getInstancedSkinMatrix(
  vec4 weights,
  uvec4 joints,
  uint instanceIndex,
  uint jointsPerInstance
) {
  return (weights.x * getInstancedJointMatrix(joints.x, instanceIndex))
       + (weights.y * getInstancedJointMatrix(joints.y, instanceIndex))
       + (weights.z * getInstancedJointMatrix(joints.z, instanceIndex))
       + (weights.w * getInstancedJointMatrix(joints.w, instanceIndex));
}
#else
#ifdef HAS_LARGE_SKIN
uniform highp sampler2D skinJointMatrices;

mat4 getSkinJointMatrix(uint jointIndex) {
  int firstColumn = int(jointIndex * 4u);
  return mat4(
    texelFetch(skinJointMatrices, ivec2(firstColumn, 0), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 1, 0), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 2, 0), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 3, 0), 0)
  );
}
#endif
#endif

mat4 getSkinMatrix(vec4 weights, uvec4 joints) {
#ifdef HAS_LARGE_SKIN
  return (weights.x * getSkinJointMatrix(joints.x))
       + (weights.y * getSkinJointMatrix(joints.y))
       + (weights.z * getSkinJointMatrix(joints.z))
       + (weights.w * getSkinJointMatrix(joints.w));
#else
  return (weights.x * skin.jointMatrix[joints.x])
       + (weights.y * skin.jointMatrix[joints.y])
       + (weights.z * skin.jointMatrix[joints.z])
       + (weights.w * skin.jointMatrix[joints.w]);
#endif
}

`,Mw="",Tw={props:{},uniforms:{},bindings:{},name:"skin",bindingLayout:[{name:"skin",group:0},{name:"skinJointMatrices",group:0,visibility:1}],dependencies:[],source:Sw,vs:ww,fs:Mw,defines:{SKIN_MAX_JOINTS:hn},getUniforms:(t={},e)=>{const{jointMatrices:n,skinJointMatrices:i,scenegraphsFromGLTF:r,skinIndex:s=0,meshWorldMatrix:o}=t,a=i?{skinJointMatrices:i}:{};if(n)return{jointMatrix:Aw(n),...a};const c=r?.gltf?.skins?.[s];if(!c)return{jointMatrix:[],...a};const{inverseBindMatrices:l,joints:u,skeleton:f}=c,h=r.gltfNodeIndexToNodeMap,d=new Map,p=f===void 0?void 0:h?.get(f),m=p?[p]:r.scenes||[];for(const y of m)y.preorderTraversal((_,{worldMatrix:x})=>{d.set(_.id,x)});const g=o?new Q(o).invert():null,b=new Float32Array(hn*16),v=l?.value;for(let y=0;y<Math.min(u.length,hn);y++){const _=h?.get(u[y]);if(!_)continue;const x=d.get(_.id)||_.matrix,w=g?new Q(g).multiplyRight(x):new Q(x);v&&v.length>=(y+1)*16&&w.multiplyRight(new Q(Array.from(v.slice(y*16,(y+1)*16)))),b.set(w,y*16)}return{jointMatrix:b,...a}},uniformTypes:{jointMatrix:["mat4x4<f32>",hn]}};function Aw(t){const e=new Float32Array(hn*16);return e.set(t instanceof Float32Array?t.subarray(0,e.length):t.slice(0,e.length)),e}const Cw=`
#ifdef HAS_GPU_CROWD_ANIMATION
@group(0) @binding(auto) var<storage, read> gpuAnimationFrames: array<vec4f>;

fn readGPUAnimationFrame(frame: u32, offset: u32, frameStride: u32) -> vec4f {
  return gpuAnimationFrames[frame * frameStride + offset];
}

fn sampleGPUAnimationFrame(
  frames: vec4f,
  blend: vec4f,
  offset: u32,
  frameStride: u32
) -> vec4f {
  let first = mix(
    readGPUAnimationFrame(u32(frames.x), offset, frameStride),
    readGPUAnimationFrame(u32(frames.y), offset, frameStride),
    frames.z
  );
  if (blend.w <= 0.0) {
    return first;
  }
  let second = mix(
    readGPUAnimationFrame(u32(blend.x), offset, frameStride),
    readGPUAnimationFrame(u32(blend.y), offset, frameStride),
    blend.z
  );
  return mix(first, second, blend.w);
}

fn sampleGPUAnimationMatrix(
  frames: vec4f,
  blend: vec4f,
  firstColumn: u32,
  frameStride: u32
) -> mat4x4f {
  return mat4x4f(
    sampleGPUAnimationFrame(frames, blend, firstColumn, frameStride),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 1u, frameStride),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 2u, frameStride),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 3u, frameStride)
  );
}

fn getGPUAnimatedSkinMatrix(
  weights: vec4f,
  joints: vec4u,
  frames: vec4f,
  blend: vec4f,
  frameStride: u32
) -> mat4x4f {
  return weights.x * sampleGPUAnimationMatrix(frames, blend, 4u + joints.x * 4u, frameStride)
       + weights.y * sampleGPUAnimationMatrix(frames, blend, 4u + joints.y * 4u, frameStride)
       + weights.z * sampleGPUAnimationMatrix(frames, blend, 4u + joints.z * 4u, frameStride)
       + weights.w * sampleGPUAnimationMatrix(frames, blend, 4u + joints.w * 4u, frameStride);
}
#endif

#ifdef HAS_INSTANCED_MORPH
@group(0) @binding(auto) var<storage, read> gpuMorphTargets: array<vec4f>;

#ifndef HAS_GPU_CROWD_ANIMATION
@group(0) @binding(auto) var<storage, read> gpuMorphWeights: array<vec4f>;
#endif

fn getGPUCrowdMorphWeight(
  instanceIndex: u32,
  targetIndex: u32,
  targetCount: u32,
  jointsPerInstance: u32,
  frames: vec4f,
  blend: vec4f,
  frameStride: u32
) -> f32 {
#ifdef HAS_GPU_CROWD_ANIMATION
  let offset = 4u + jointsPerInstance * 4u + targetIndex;
  return sampleGPUAnimationFrame(frames, blend, offset, frameStride).x;
#else
  let packedCount = (targetCount + 3u) / 4u;
  let packedWeights = gpuMorphWeights[instanceIndex * packedCount + targetIndex / 4u];
  return packedWeights[targetIndex % 4u];
#endif
}

fn getGPUCrowdMorphDelta(
  instanceIndex: u32,
  vertexIndex: u32,
  attributeIndex: u32,
  vertexCount: u32,
  targetCount: u32,
  jointsPerInstance: u32,
  frames: vec4f,
  blend: vec4f,
  frameStride: u32
) -> vec3f {
  var result = vec3f(0.0);
  for (var targetIndex = 0u; targetIndex < targetCount; targetIndex++) {
    let weight = getGPUCrowdMorphWeight(
      instanceIndex,
      targetIndex,
      targetCount,
      jointsPerInstance,
      frames,
      blend,
      frameStride
    );
    let offset = (targetIndex * 3u + attributeIndex) * vertexCount + vertexIndex;
    result += gpuMorphTargets[offset].xyz * weight;
  }
  return result;
}
#endif
`,Iw=`
#ifdef HAS_GPU_CROWD_ANIMATION
uniform highp sampler2D gpuAnimationFrames;

vec4 sampleGPUAnimationFrame(vec4 frames, vec4 blend, int offset) {
  vec4 first = mix(
    texelFetch(gpuAnimationFrames, ivec2(offset, int(frames.x)), 0),
    texelFetch(gpuAnimationFrames, ivec2(offset, int(frames.y)), 0),
    frames.z
  );
  if (blend.w <= 0.0) {
    return first;
  }
  vec4 second = mix(
    texelFetch(gpuAnimationFrames, ivec2(offset, int(blend.x)), 0),
    texelFetch(gpuAnimationFrames, ivec2(offset, int(blend.y)), 0),
    blend.z
  );
  return mix(first, second, blend.w);
}

mat4 sampleGPUAnimationMatrix(vec4 frames, vec4 blend, int firstColumn) {
  return mat4(
    sampleGPUAnimationFrame(frames, blend, firstColumn),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 1),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 2),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 3)
  );
}

mat4 getGPUAnimatedSkinMatrix(vec4 weights, uvec4 joints, vec4 frames, vec4 blend) {
  return weights.x * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.x) * 4)
       + weights.y * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.y) * 4)
       + weights.z * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.z) * 4)
       + weights.w * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.w) * 4);
}
#endif

#ifdef HAS_INSTANCED_MORPH
uniform highp sampler2D gpuMorphTargets;

#ifndef HAS_GPU_CROWD_ANIMATION
uniform highp sampler2D gpuMorphWeights;
#endif

float getGPUCrowdMorphWeight(
  uint instanceIndex,
  uint targetIndex,
  uint jointsPerInstance,
  vec4 frames,
  vec4 blend
) {
#ifdef HAS_GPU_CROWD_ANIMATION
  int offset = 4 + int(jointsPerInstance) * 4 + int(targetIndex);
  return sampleGPUAnimationFrame(frames, blend, offset).x;
#else
  vec4 packedWeights = texelFetch(
    gpuMorphWeights,
    ivec2(int(targetIndex / 4u), int(instanceIndex)),
    0
  );
  return packedWeights[int(targetIndex % 4u)];
#endif
}

vec3 getGPUCrowdMorphDelta(
  uint instanceIndex,
  uint vertexIndex,
  uint attributeIndex,
  uint targetCount,
  uint jointsPerInstance,
  vec4 frames,
  vec4 blend
) {
  vec3 result = vec3(0.0);
  for (uint targetIndex = 0u; targetIndex < targetCount; targetIndex++) {
    float weight = getGPUCrowdMorphWeight(
      instanceIndex,
      targetIndex,
      jointsPerInstance,
      frames,
      blend
    );
    result += texelFetch(
      gpuMorphTargets,
      ivec2(int(vertexIndex), int(targetIndex * 3u + attributeIndex)),
      0
    ).xyz * weight;
  }
  return result;
}
#endif
`,Ew={name:"gpuAnimation",props:{},uniforms:{},bindings:{},source:Cw,vs:Iw,fs:"",bindingLayout:[{name:"gpuAnimationFrames",group:0,visibility:1},{name:"gpuMorphTargets",group:0,visibility:1},{name:"gpuMorphWeights",group:0,visibility:1}],getUniforms(t={}){return t}},mi=4;function Gp(){return{color:[0,0,0],position:[0,0,0],halfAxisX:[0,0,0],halfAxisY:[0,0,0],normal:[0,0,-1],disk:0}}const zp={color:"vec3<f32>",position:"vec3<f32>",halfAxisX:"vec3<f32>",halfAxisY:"vec3<f32>",normal:"vec3<f32>",disk:"i32"};function yl(t,e=!1){return Array.from({length:mi},(n,i)=>{const r=t[i];if(!r)return Gp();const s=gl(r.color||(e?[255,255,255]:[1,1,1]),e);return{position:r.position,halfAxisX:r.halfAxisX,halfAxisY:r.halfAxisY,normal:r.normal,disk:r.type==="disk"?1:0,color:s.map(o=>o*(r.intensity??1e3))}})}const Df=`precision highp int;

// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
struct AmbientLight {
  vec3 color;
};

struct PointLight {
  vec3 color;
  vec3 position;
  vec3 attenuation; // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

struct DirectionalLight {
  vec3 color;
  vec3 direction;
};

struct UniformLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

struct AreaLightUniform {
  vec3 color; vec3 position; vec3 halfAxisX; vec3 halfAxisY; vec3 normal; int disk;
};

layout(std140) uniform lightingUniforms {
  int enabled;
  int directionalLightCount;
  int pointLightCount;
  int spotLightCount;
  vec3 ambientColor;
  UniformLight lights[5];
  int areaLightCount;
  AreaLightUniform areaLights[4];
} lighting;

PointLight lighting_getPointLight(int index) {
  UniformLight light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

SpotLight lighting_getSpotLight(int index) {
  UniformLight light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

DirectionalLight lighting_getDirectionalLight(int index) {
  UniformLight light =
    lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

float getPointLightAttenuation(PointLight pointLight, float distance) {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

float getSpotLightAttenuation(SpotLight spotLight, vec3 positionWorldspace) {
  vec3 light_direction = normalize(positionWorldspace - spotLight.position);
  float coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), light_direction)
  );
  float distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}

// #endif
`,Lw=`// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
const MAX_LIGHTS: i32 = 5;

struct AmbientLight {
  color: vec3<f32>,
};

struct PointLight {
  color: vec3<f32>,
  position: vec3<f32>,
  attenuation: vec3<f32>, // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct DirectionalLight {
  color: vec3<f32>,
  direction: vec3<f32>,
};

struct UniformLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct AreaLightUniform {
  color: vec3f, position: vec3f, halfAxisX: vec3f, halfAxisY: vec3f, normal: vec3f, disk: i32,
};

struct lightingUniforms {
  enabled: i32,
  directionalLightCount: i32,
  pointLightCount: i32,
  spotLightCount: i32,
  ambientColor: vec3<f32>,
  lights: array<UniformLight, 5>,
  areaLightCount: i32,
  areaLights: array<AreaLightUniform, 4>,
};

@group(2) @binding(auto) var<uniform> lighting : lightingUniforms;

fn lighting_getPointLight(index: i32) -> PointLight {
  let light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

fn lighting_getSpotLight(index: i32) -> SpotLight {
  let light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

fn lighting_getDirectionalLight(index: i32) -> DirectionalLight {
  let light = lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

fn getPointLightAttenuation(pointLight: PointLight, distance: f32) -> f32 {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

fn getSpotLightAttenuation(spotLight: SpotLight, positionWorldspace: vec3<f32>) -> f32 {
  let lightDirection = normalize(positionWorldspace - spotLight.position);
  let coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), lightDirection)
  );
  let distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}
`,$n=5,Rw={color:"vec3<f32>",position:"vec3<f32>",direction:"vec3<f32>",attenuation:"vec3<f32>",coneCos:"vec2<f32>"},Hp={props:{},uniforms:{},name:"lighting",defines:{},uniformTypes:{enabled:"i32",directionalLightCount:"i32",pointLightCount:"i32",spotLightCount:"i32",ambientColor:"vec3<f32>",lights:[Rw,$n],areaLightCount:"i32",areaLights:[zp,mi]},defaultUniforms:Ns(),bindingLayout:[{name:"lighting",group:2}],firstBindingSlot:0,source:Lw,vs:Df,fs:Df,getUniforms:Pw};function Pw(t,e={}){t=t&&{...t};const n=(t?.lights||[]).filter(u=>u.type==="rect"||u.type==="disk");if(!t)return Ns();t.lights&&(t={...t,...Bw(t.lights),lights:void 0});const{useByteColors:i,ambientLight:r,pointLights:s,spotLights:o,directionalLights:a}=t||{};if(!(r||s&&s.length>0||o&&o.length>0||a&&a.length>0)&&n.length===0)return{...Ns(),enabled:0};const l={...Ns(),...Nw({useByteColors:i,ambientLight:r,pointLights:s,spotLights:o,directionalLights:a})};return l.areaLightCount=Math.min(n.length,mi),l.areaLights=yl(n,$p(t.useByteColors,!0)),t.enabled!==void 0&&(l.enabled=t.enabled?1:0),l}function Nw({useByteColors:t,ambientLight:e,pointLights:n=[],spotLights:i=[],directionalLights:r=[]}){const s=jp();let o=0,a=0,c=0,l=0;for(const u of n){if(o>=$n)break;s[o]={...s[o],color:ys(u,t),position:u.position,attenuation:u.attenuation||[1,0,0]},o++,a++}for(const u of i){if(o>=$n)break;s[o]={...s[o],color:ys(u,t),position:u.position,direction:u.direction,attenuation:u.attenuation||[1,0,0],coneCos:Fw(u)},o++,c++}for(const u of r){if(o>=$n)break;s[o]={...s[o],color:ys(u,t),direction:u.direction},o++,l++}return n.length+i.length+r.length>$n&&console.warn(`MAX_LIGHTS exceeded, truncating to ${$n}`),{ambientColor:ys(e,t),directionalLightCount:l,pointLightCount:a,spotLightCount:c,lights:s}}function Bw(t){const e={pointLights:[],spotLights:[],directionalLights:[]};for(const n of t||[])switch(n.type){case"ambient":e.ambientLight=n;break;case"directional":e.directionalLights?.push(n);break;case"point":e.pointLights?.push(n);break;case"spot":e.spotLights?.push(n);break}return e}function ys(t={},e){const{color:n=[0,0,0],intensity:i=1}=t;return gl(n,$p(e,!0)).map(s=>s*i)}function Ns(){return{enabled:1,directionalLightCount:0,pointLightCount:0,spotLightCount:0,ambientColor:[.1,.1,.1],lights:jp(),areaLightCount:0,areaLights:yl([])}}function jp(){return Array.from({length:$n},()=>Ow())}function Ow(){return{color:[1,1,1],position:[1,1,2],direction:[1,1,1],attenuation:[1,0,0],coneCos:[1,0]}}function Fw(t){const e=t.innerConeAngle??0,n=t.outerConeAngle??Math.PI/4;return[Math.cos(e),Math.cos(n)]}const Dw=`#ifdef USE_IBL
@group(2) @binding(auto) var pbr_diffuseEnvSampler: texture_cube<f32>;
@group(2) @binding(auto) var pbr_diffuseEnvSamplerSampler: sampler;
@group(2) @binding(auto) var pbr_specularEnvSampler: texture_cube<f32>;
@group(2) @binding(auto) var pbr_specularEnvSamplerSampler: sampler;
@group(2) @binding(auto) var pbr_brdfLUT: texture_2d<f32>;
@group(2) @binding(auto) var pbr_brdfLUTSampler: sampler;
#endif
`,Uf=`#ifdef USE_IBL
uniform samplerCube pbr_diffuseEnvSampler;
uniform samplerCube pbr_specularEnvSampler;
uniform sampler2D pbr_brdfLUT;
#endif
`,Uw={name:"ibl",firstBindingSlot:32,bindingLayout:[{name:"pbr_diffuseEnvSampler",group:2},{name:"pbr_specularEnvSampler",group:2},{name:"pbr_brdfLUT",group:2}],source:Dw,vs:Uf,fs:Uf},Vf=`
#ifdef USE_AREA_LIGHT_LTC
uniform sampler2D areaLTCMatrix;
uniform sampler2D areaLTCAmplitude;
// GGX fit and Fresnel decomposition: Heitz, Dupuy, Hill and Neubelt, SIGGRAPH 2016.
// Explicit bilinear lookup avoids requiring filterable float32 textures on WebGPU.
vec4 areaLTC_lookup(sampler2D table, vec2 coordinate) {
  vec2 position = clamp(coordinate, 0.0, 1.0) * 63.0;
  ivec2 lower = ivec2(floor(position));
  ivec2 upper = min(lower + ivec2(1), ivec2(63));
  vec2 fraction = fract(position);
  return mix(mix(texelFetch(table, lower, 0), texelFetch(table, ivec2(upper.x, lower.y), 0), fraction.x),
             mix(texelFetch(table, ivec2(lower.x, upper.y), 0), texelFetch(table, upper, 0), fraction.x), fraction.y);
}

// Exact horizon clipping followed by the spherical polygon edge integral.
// Disk support uses an inscribed 32-gon; the area error is below 0.65 percent.
float areaLTC_integral(AreaLightUniform light, vec3 receiver, vec3 normal, vec3 view, mat3 inverseTransform) {
  if (dot(light.normal, receiver - light.position) <= 0.0) return 0.0;
  vec3 tangent = view - normal * dot(view, normal);
  if (dot(tangent, tangent) < 1e-8) {
    vec3 axis = abs(normal.z) < 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
    tangent = cross(axis, normal);
  }
  tangent = normalize(tangent);
  mat3 transform = inverseTransform * transpose(mat3(tangent, -cross(normal, tangent), normal));
  vec3 vertices[33];
  int count = light.disk != 0 ? 32 : 4;
  for (int index = 0; index < 32; index++) {
    if (index >= count) break;
    vec2 coordinate;
    if (light.disk != 0) {
      float angle = float(index) * 6.28318530718 / 32.0;
      coordinate = vec2(cos(angle), -sin(angle));
    } else {
      coordinate = index == 0 ? vec2(1.0, -1.0) : index == 1 ? vec2(-1.0, -1.0) : index == 2 ? vec2(-1.0, 1.0) : vec2(1.0, 1.0);
    }
    vertices[index] = transform * (light.position + coordinate.x * light.halfAxisX + coordinate.y * light.halfAxisY - receiver);
  }
  vec3 clipped[34];
  int clippedCount = 0;
  for (int index = 0; index < 32; index++) {
    if (index >= count) break;
    vec3 start = vertices[index];
    vec3 end = vertices[(index + 1) % count];
    if (start.z > 0.0) { clipped[clippedCount] = start; clippedCount++; }
    if ((start.z > 0.0) != (end.z > 0.0)) {
      clipped[clippedCount] = mix(start, end, start.z / (start.z - end.z));
      clippedCount++;
    }
  }
  if (clippedCount < 3) return 0.0;
  vec3 integral = vec3(0.0);
  for (int index = 0; index < 34; index++) {
    if (index >= clippedCount) break;
    vec3 start = normalize(clipped[index]);
    vec3 end = normalize(clipped[(index + 1) % clippedCount]);
    vec3 edge = cross(start, end);
    float sine = length(edge);
    if (sine > 1e-7) integral += edge * (acos(clamp(dot(start, end), -1.0, 1.0)) / sine);
  }
  return min(abs(integral.z) / 6.28318530718, 1.0);
}

vec3 areaLTC_specular(AreaLightUniform light, vec3 receiver, vec3 normal, vec3 view, float roughness, vec3 reflectance0, vec3 reflectance90) {
  vec2 coordinate = vec2(roughness, sqrt(1.0 - clamp(dot(normal, view), 0.0, 1.0)));
  vec4 coefficients = areaLTC_lookup(areaLTCMatrix, coordinate);
  vec4 amplitude = areaLTC_lookup(areaLTCAmplitude, coordinate);
  mat3 inverseTransform = mat3(vec3(coefficients.x, 0.0, coefficients.y), vec3(0.0, 1.0, 0.0), vec3(coefficients.z, 0.0, coefficients.w));
  vec3 fresnel = reflectance0 * amplitude.x + (reflectance90 - reflectance0) * amplitude.y;
  return light.color * fresnel * areaLTC_integral(light, receiver, normal, view, inverseTransform);
}

vec3 areaLTC_evaluate(int index, vec3 receiver, vec3 normal, vec3 view, float roughness, vec3 diffuseColor, vec3 reflectance0, vec3 reflectance90) {
  AreaLightUniform light = areaLighting_getLight(index);
  float diffuseIntegral = areaLTC_integral(light, receiver, normal, view, mat3(1.0));
  return light.color * diffuseColor * (vec3(1.0) - reflectance0) * diffuseIntegral +
    areaLTC_specular(light, receiver, normal, view, roughness, reflectance0, reflectance90);
}
#endif
`,Vw=`
#ifdef USE_AREA_LIGHT_LTC
@group(2) @binding(auto) var areaLTCMatrix: texture_2d<f32>;
@group(2) @binding(auto) var areaLTCAmplitude: texture_2d<f32>;
fn areaLTC_lookup(table: texture_2d<f32>, coordinate: vec2f) -> vec4f {
  let position = clamp(coordinate, vec2f(0.0), vec2f(1.0)) * 63.0;
  let lower = vec2i(floor(position));
  let upper = min(lower + vec2i(1), vec2i(63));
  let fraction = fract(position);
  return mix(mix(textureLoad(table, lower, 0), textureLoad(table, vec2i(upper.x, lower.y), 0), fraction.x),
             mix(textureLoad(table, vec2i(lower.x, upper.y), 0), textureLoad(table, upper, 0), fraction.x), fraction.y);
}
fn areaLTC_integral(light: AreaLightUniform, receiver: vec3f, normal: vec3f, view: vec3f, inverseTransform: mat3x3f) -> f32 {
  if (dot(light.normal, receiver - light.position) <= 0.0) { return 0.0; }
  var tangent = view - normal * dot(view, normal);
  if (dot(tangent, tangent) < 1e-8) {
    let axis = select(vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0), abs(normal.z) < 0.9);
    tangent = cross(axis, normal);
  }
  tangent = normalize(tangent);
  let transform = inverseTransform * transpose(mat3x3f(tangent, -cross(normal, tangent), normal));
  var vertices: array<vec3f, 33>;
  let count = select(4, 32, light.disk != 0);
  for (var index = 0; index < 32; index++) {
    if (index >= count) { break; }
    var coordinate: vec2f;
    if (light.disk != 0) {
      let angle = f32(index) * 6.28318530718 / 32.0;
      coordinate = vec2f(cos(angle), -sin(angle));
    } else {
      coordinate = vec2f(1.0, 1.0);
      if (index == 0) { coordinate = vec2f(1.0, -1.0); }
      if (index == 1) { coordinate = vec2f(-1.0, -1.0); }
      if (index == 2) { coordinate = vec2f(-1.0, 1.0); }
    }
    vertices[index] = transform * (light.position + coordinate.x * light.halfAxisX + coordinate.y * light.halfAxisY - receiver);
  }
  var clipped: array<vec3f, 34>;
  var clippedCount = 0;
  for (var index = 0; index < 32; index++) {
    if (index >= count) { break; }
    let start = vertices[index];
    let end = vertices[(index + 1) % count];
    if (start.z > 0.0) { clipped[clippedCount] = start; clippedCount++; }
    if ((start.z > 0.0) != (end.z > 0.0)) {
      clipped[clippedCount] = mix(start, end, start.z / (start.z - end.z));
      clippedCount++;
    }
  }
  if (clippedCount < 3) { return 0.0; }
  var integral = vec3f(0.0);
  for (var index = 0; index < 34; index++) {
    if (index >= clippedCount) { break; }
    let start = normalize(clipped[index]);
    let end = normalize(clipped[(index + 1) % clippedCount]);
    let edge = cross(start, end);
    let sine = length(edge);
    if (sine > 1e-7) { integral += edge * (acos(clamp(dot(start, end), -1.0, 1.0)) / sine); }
  }
  return min(abs(integral.z) / 6.28318530718, 1.0);
}
fn areaLTC_specular(light: AreaLightUniform, receiver: vec3f, normal: vec3f, view: vec3f, roughness: f32, reflectance0: vec3f, reflectance90: vec3f) -> vec3f {
  let coordinate = vec2f(roughness, sqrt(1.0 - clamp(dot(normal, view), 0.0, 1.0)));
  let coefficients = areaLTC_lookup(areaLTCMatrix, coordinate);
  let amplitude = areaLTC_lookup(areaLTCAmplitude, coordinate);
  let inverseTransform = mat3x3f(vec3f(coefficients.x, 0.0, coefficients.y), vec3f(0.0, 1.0, 0.0), vec3f(coefficients.z, 0.0, coefficients.w));
  let fresnel = reflectance0 * amplitude.x + (reflectance90 - reflectance0) * amplitude.y;
  return light.color * fresnel * areaLTC_integral(light, receiver, normal, view, inverseTransform);
}
fn areaLTC_evaluate(index: i32, receiver: vec3f, normal: vec3f, view: vec3f, roughness: f32, diffuseColor: vec3f, reflectance0: vec3f, reflectance90: vec3f) -> vec3f {
  let light = areaLighting_getLight(index);
  let diffuseIntegral = areaLTC_integral(light, receiver, normal, view, mat3x3f(vec3f(1.0,0.0,0.0),vec3f(0.0,1.0,0.0),vec3f(0.0,0.0,1.0)));
  return light.color * diffuseColor * (vec3f(1.0) - reflectance0) * diffuseIntegral +
    areaLTC_specular(light, receiver, normal, view, roughness, reflectance0, reflectance90);
}
#endif
`,kf=`
layout(std140) uniform areaLightingUniforms {
  int lightCount;
  int sampleCount;
  AreaLightUniform lights[4];
} areaLighting;

int areaLighting_getLightCount() { return lighting.areaLightCount + areaLighting.lightCount; }
AreaLightUniform areaLighting_getLight(int index) {
  if (index < lighting.areaLightCount) return lighting.areaLights[index];
  return areaLighting.lights[index - lighting.areaLightCount];
}

PointLight areaLighting_getSample(int lightIndex, int sampleIndex, vec3 receiver) {
  AreaLightUniform light = areaLighting_getLight(lightIndex);
  int grid = int(sqrt(float(areaLighting.sampleCount)));
  vec2 coordinate = (vec2(float(sampleIndex % grid), float(sampleIndex / grid)) + 0.5) / float(grid);
  float area = 4.0 * length(light.halfAxisX) * length(light.halfAxisY);
  if (light.disk != 0) {
    float radius = sqrt(coordinate.y);
    float angle = coordinate.x * 6.28318530718;
    coordinate = radius * vec2(cos(angle), sin(angle));
    area *= 0.785398163397;
  } else {
    coordinate = coordinate * 2.0 - 1.0;
  }
  vec3 position = light.position + coordinate.x * light.halfAxisX + coordinate.y * light.halfAxisY;
  vec3 displacement = receiver - position;
  float distanceSquared = max(dot(displacement, displacement), 0.000001);
  float emissionCosine = max(dot(light.normal, displacement * inversesqrt(distanceSquared)), 0.0);
  return PointLight(light.color * (area * emissionCosine / (float(areaLighting.sampleCount) * distanceSquared)), position, vec3(1.0, 0.0, 0.0));
}
`,kw=`
struct AreaLightingUniforms {
  lightCount: i32,
  sampleCount: i32,
  lights: array<AreaLightUniform, 4>,
};
@group(2) @binding(auto) var<uniform> areaLighting: AreaLightingUniforms;

fn areaLighting_getLightCount() -> i32 { return lighting.areaLightCount + areaLighting.lightCount; }
fn areaLighting_getLight(index: i32) -> AreaLightUniform {
  if (index < lighting.areaLightCount) { return lighting.areaLights[index]; }
  return areaLighting.lights[index - lighting.areaLightCount];
}

fn areaLighting_getSample(lightIndex: i32, sampleIndex: i32, receiver: vec3f) -> PointLight {
  let light = areaLighting_getLight(lightIndex);
  let grid = i32(sqrt(f32(areaLighting.sampleCount)));
  var coordinate = (vec2f(f32(sampleIndex % grid), f32(sampleIndex / grid)) + 0.5) / f32(grid);
  var area = 4.0 * length(light.halfAxisX) * length(light.halfAxisY);
  if (light.disk != 0) {
    let radius = sqrt(coordinate.y);
    let angle = coordinate.x * 6.28318530718;
    coordinate = radius * vec2f(cos(angle), sin(angle));
    area *= 0.785398163397;
  } else {
    coordinate = coordinate * 2.0 - 1.0;
  }
  let position = light.position + coordinate.x * light.halfAxisX + coordinate.y * light.halfAxisY;
  let displacement = receiver - position;
  let distanceSquared = max(dot(displacement, displacement), 0.000001);
  let emissionCosine = max(dot(light.normal, displacement * inverseSqrt(distanceSquared)), 0.0);
  return PointLight(light.color * (area * emissionCosine / (f32(areaLighting.sampleCount) * distanceSquared)), position, vec3f(1.0, 0.0, 0.0));
}
`,$w={name:"areaLighting",props:{},uniforms:{},dependencies:[Hp],defaultUniforms:{lightCount:0,sampleCount:64,lights:Array.from({length:mi},Gp)},uniformTypes:{lightCount:"i32",sampleCount:"i32",lights:[zp,mi]},bindingLayout:[{name:"areaLighting",group:2},{name:"areaLTCMatrix",group:2},{name:"areaLTCAmplitude",group:2}],source:kw+Vw,vs:kf+Vf,fs:kf+Vf,getUniforms(t={}){const e=t.lights||[];return{lightCount:Math.min(e.length,mi),sampleCount:t.sampleCount||64,lights:yl(e,t.useByteColors)}}},Gw=`out vec3 pbr_vPosition;
out vec2 pbr_vUV0;
out vec2 pbr_vUV1;

#ifdef HAS_NORMALS
# ifdef HAS_TANGENTS
out mat3 pbr_vTBN;
# else
out vec3 pbr_vNormal;
# endif
#endif

// The caller supplies surface data in the same coordinate space as lighting and camera.
void pbr_setSurfaceInputs(vec3 position, vec3 normal, mat3 tangentFrame, vec2 uv0, vec2 uv1) {
  pbr_vPosition = position;
#ifdef HAS_NORMALS
#ifdef HAS_TANGENTS
  pbr_vTBN = tangentFrame;
#else
  pbr_vNormal = normal;
#endif
#endif
  pbr_vUV0 = uv0;
  pbr_vUV1 = uv1;
}

#ifndef PBR_USE_EXPLICIT_SURFACE
void pbr_setPositionNormalTangentUV(vec4 position, vec4 normal, vec4 tangent, vec2 uv0, vec2 uv1) {
  vec4 transformedPosition = pbrProjection.modelMatrix * position;
  vec3 transformedNormal = vec3(0.0, 0.0, 1.0);
  mat3 tangentFrame = mat3(1.0);
#ifdef HAS_NORMALS
  transformedNormal = normalize(vec3(pbrProjection.normalMatrix * vec4(normal.xyz, 0.0)));
#ifdef HAS_TANGENTS
  vec3 transformedTangent = normalize(vec3(pbrProjection.modelMatrix * vec4(tangent.xyz, 0.0)));
  vec3 bitangent = cross(transformedNormal, transformedTangent) * tangent.w;
  tangentFrame = mat3(transformedTangent, bitangent, transformedNormal);
#endif
#endif
#ifndef HAS_UV
  uv0 = vec2(0.0);
#endif
  pbr_setSurfaceInputs(transformedPosition.xyz / transformedPosition.w, transformedNormal, tangentFrame, uv0, uv1);
}
#endif
`,zw=`precision highp float;

layout(std140) uniform pbrMaterialUniforms {
  // Material is unlit
  bool unlit;

  // Base color map
  bool baseColorMapEnabled;
  vec4 baseColorFactor;

  bool normalMapEnabled;  
  float normalScale; // #ifdef HAS_NORMALMAP

  bool emissiveMapEnabled;
  vec3 emissiveFactor; // #ifdef HAS_EMISSIVEMAP

  vec2 metallicRoughnessValues;
  bool metallicRoughnessMapEnabled;

  bool occlusionMapEnabled;
  float occlusionStrength; // #ifdef HAS_OCCLUSIONMAP
  
  bool alphaCutoffEnabled;
  float alphaCutoff; // #ifdef ALPHA_CUTOFF
  bool alphaBlendEnabled;

  vec3 specularColorFactor;
  float specularIntensityFactor;
  bool specularColorMapEnabled;
  bool specularIntensityMapEnabled;

  float ior;

  float transmissionFactor;
  bool transmissionMapEnabled;

  float thicknessFactor;
  float attenuationDistance;
  vec3 attenuationColor;

  float clearcoatFactor;
  float clearcoatRoughnessFactor;
  bool clearcoatMapEnabled;
  bool clearcoatRoughnessMapEnabled;

  vec3 sheenColorFactor;
  float sheenRoughnessFactor;
  bool sheenColorMapEnabled;
  bool sheenRoughnessMapEnabled;

  float iridescenceFactor;
  float iridescenceIor;
  vec2 iridescenceThicknessRange;
  bool iridescenceMapEnabled;

  float anisotropyStrength;
  float anisotropyRotation;
  vec2 anisotropyDirection;
  bool anisotropyMapEnabled;

  float emissiveStrength;
  float dispersion;
  
  // IBL
  bool IBLenabled;
  vec2 scaleIBLAmbient; // #ifdef USE_IBL
  
  // debugging flags used for shader output of intermediate PBR variables
  // #ifdef PBR_DEBUG
  vec4 scaleDiffBaseMR;
  vec4 scaleFGDSpec;
  // #endif

  int baseColorUVSet;
  mat3 baseColorUVTransform;
  int metallicRoughnessUVSet;
  mat3 metallicRoughnessUVTransform;
  int normalUVSet;
  mat3 normalUVTransform;
  int occlusionUVSet;
  mat3 occlusionUVTransform;
  int emissiveUVSet;
  mat3 emissiveUVTransform;
  int specularColorUVSet;
  mat3 specularColorUVTransform;
  int specularIntensityUVSet;
  mat3 specularIntensityUVTransform;
  int transmissionUVSet;
  mat3 transmissionUVTransform;
  int thicknessUVSet;
  mat3 thicknessUVTransform;
  int clearcoatUVSet;
  mat3 clearcoatUVTransform;
  int clearcoatRoughnessUVSet;
  mat3 clearcoatRoughnessUVTransform;
  int clearcoatNormalUVSet;
  mat3 clearcoatNormalUVTransform;
  int sheenColorUVSet;
  mat3 sheenColorUVTransform;
  int sheenRoughnessUVSet;
  mat3 sheenRoughnessUVTransform;
  int iridescenceUVSet;
  mat3 iridescenceUVTransform;
  int iridescenceThicknessUVSet;
  mat3 iridescenceThicknessUVTransform;
  int anisotropyUVSet;
  mat3 anisotropyUVTransform;

  float bumpFactor;
  bool bumpMapEnabled;
  float diffuseTransmissionFactor;
  bool diffuseTransmissionMapEnabled;
  vec3 diffuseTransmissionColorFactor;
  bool diffuseTransmissionColorMapEnabled;
  vec3 multiscatterColorFactor;
  bool multiscatterColorMapEnabled;
  float scatterAnisotropy;

  int bumpUVSet;
  mat3 bumpUVTransform;
  int diffuseTransmissionUVSet;
  mat3 diffuseTransmissionUVTransform;
  int diffuseTransmissionColorUVSet;
  mat3 diffuseTransmissionColorUVTransform;
  int multiscatterColorUVSet;
  mat3 multiscatterColorUVTransform;
  bool lightmapMapEnabled;
  float lightmapIntensity;
  int lightmapUVSet;
  mat3 lightmapUVTransform;
  float scatterStrengthFactor;
} pbrMaterial;

// Samplers
#ifdef HAS_BASECOLORMAP
uniform sampler2D pbr_baseColorSampler;
#endif
#ifdef HAS_NORMALMAP
uniform sampler2D pbr_normalSampler;
#endif
#ifdef HAS_EMISSIVEMAP
uniform sampler2D pbr_emissiveSampler;
#endif
#ifdef HAS_LIGHTMAP
uniform sampler2D pbr_lightmapSampler;
#endif
#ifdef HAS_METALROUGHNESSMAP
uniform sampler2D pbr_metallicRoughnessSampler;
#endif
#ifdef HAS_OCCLUSIONMAP
uniform sampler2D pbr_occlusionSampler;
#endif
#ifdef HAS_SPECULARCOLORMAP
uniform sampler2D pbr_specularColorSampler;
#endif
#ifdef HAS_SPECULARINTENSITYMAP
uniform sampler2D pbr_specularIntensitySampler;
#endif
#ifdef HAS_TRANSMISSIONMAP
uniform sampler2D pbr_transmissionSampler;
#endif
#ifdef HAS_THICKNESSMAP
uniform sampler2D pbr_thicknessSampler;
#endif
#ifdef HAS_CLEARCOATMAP
uniform sampler2D pbr_clearcoatSampler;
#endif
#ifdef HAS_CLEARCOATROUGHNESSMAP
uniform sampler2D pbr_clearcoatRoughnessSampler;
#endif
#ifdef HAS_CLEARCOATNORMALMAP
uniform sampler2D pbr_clearcoatNormalSampler;
#endif
#ifdef HAS_SHEENCOLORMAP
uniform sampler2D pbr_sheenColorSampler;
#endif
#ifdef HAS_SHEENROUGHNESSMAP
uniform sampler2D pbr_sheenRoughnessSampler;
#endif
#ifdef HAS_IRIDESCENCEMAP
uniform sampler2D pbr_iridescenceSampler;
#endif
#ifdef HAS_IRIDESCENCETHICKNESSMAP
uniform sampler2D pbr_iridescenceThicknessSampler;
#endif
#ifdef HAS_ANISOTROPYMAP
uniform sampler2D pbr_anisotropySampler;
#endif
#ifdef HAS_BUMPMAP
uniform sampler2D pbr_bumpSampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONMAP
uniform sampler2D pbr_diffuseTransmissionSampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
uniform sampler2D pbr_diffuseTransmissionColorSampler;
#endif
#ifdef HAS_MULTISCATTERCOLORMAP
uniform sampler2D pbr_multiscatterColorSampler;
#endif
// Inputs from vertex shader

in vec3 pbr_vPosition;
in vec2 pbr_vUV0;
in vec2 pbr_vUV1;

#ifdef HAS_NORMALS
#ifdef HAS_TANGENTS
in mat3 pbr_vTBN;
#else
in vec3 pbr_vNormal;
#endif
#endif

// Encapsulate the various inputs used by the various functions in the shading equation
// We store values in this struct to simplify the integration of alternative implementations
// of the shading terms, outlined in the Readme.MD Appendix.
struct PBRInfo {
  float NdotL;                  // cos angle between normal and light direction
  float NdotV;                  // cos angle between normal and view direction
  float NdotH;                  // cos angle between normal and half vector
  float LdotH;                  // cos angle between light direction and half vector
  float VdotH;                  // cos angle between view direction and half vector
  float perceptualRoughness;    // roughness value, as authored by the model creator (input to shader)
  float metalness;              // metallic value at the surface
  vec3 reflectance0;            // full reflectance color (normal incidence angle)
  vec3 reflectance90;           // reflectance color at grazing angle
  float alphaRoughness;         // roughness mapped to a more linear change in the roughness (proposed by [2])
  vec3 diffuseColor;            // color contribution from diffuse lighting
  vec3 specularColor;           // color contribution from specular lighting
  vec3 n;                       // normal at surface point
  vec3 v;                       // vector from surface point to camera
  vec3 l;                       // direction from the surface toward the current light
  vec3 h;                       // half vector between the current light and camera
};

const float M_PI = 3.141592653589793;
const float c_MinRoughness = 0.04;

// Widen sub-pixel specular lobes using the screen-space normal footprint.
// This is geometric specular antialiasing: the normal variance is converted
// into an additional squared perceptual roughness before evaluating BRDFs.
float widenSpecularRoughness(float perceptualRoughness, vec3 normal)
{
  vec3 normalDerivativeX = dFdx(normal);
  vec3 normalDerivativeY = dFdy(normal);
  float normalVariance =
    dot(normalDerivativeX, normalDerivativeX) +
    dot(normalDerivativeY, normalDerivativeY);
  float kernelRoughnessSquared = min(2.0 * normalVariance, 1.0);
  return clamp(
    sqrt(perceptualRoughness * perceptualRoughness + kernelRoughnessSquared),
    c_MinRoughness,
    1.0
  );
}

vec3 calculateFinalColor(PBRInfo pbrInfo, vec3 lightColor);

vec4 SRGBtoLINEAR(vec4 srgbIn)
{
#ifdef MANUAL_SRGB
#ifdef SRGB_FAST_APPROXIMATION
  vec3 linOut = pow(srgbIn.xyz,vec3(2.2));
#else // SRGB_FAST_APPROXIMATION
  vec3 bLess = step(vec3(0.04045),srgbIn.xyz);
  vec3 linOut = mix( srgbIn.xyz/vec3(12.92), pow((srgbIn.xyz+vec3(0.055))/vec3(1.055),vec3(2.4)), bLess );
#endif //SRGB_FAST_APPROXIMATION
  return vec4(linOut,srgbIn.w);;
#else //MANUAL_SRGB
  return srgbIn;
#endif //MANUAL_SRGB
}

vec2 getMaterialUV(int uvSet, mat3 uvTransform)
{
  vec2 baseUV = uvSet == 1 ? pbr_vUV1 : pbr_vUV0;
  return (uvTransform * vec3(baseUV, 1.0)).xy;
}

// Returns the linear base color texel, with white as the disabled-map multiplier.
vec4 pbr_sampleBaseColorMap()
{
#ifdef HAS_BASECOLORMAP
  if (pbrMaterial.baseColorMapEnabled) {
    vec2 uv = getMaterialUV(pbrMaterial.baseColorUVSet, pbrMaterial.baseColorUVTransform);
    return SRGBtoLINEAR(texture(pbr_baseColorSampler, uv));
  }
#endif
  return vec4(1.0);
}

// Returns the metallic-roughness texel, with white as the disabled-map multiplier.
vec4 pbr_sampleMetallicRoughnessMap()
{
#ifdef HAS_METALROUGHNESSMAP
  if (pbrMaterial.metallicRoughnessMapEnabled) {
    vec2 uv = getMaterialUV(
      pbrMaterial.metallicRoughnessUVSet,
      pbrMaterial.metallicRoughnessUVTransform
    );
    return texture(pbr_metallicRoughnessSampler, uv);
  }
#endif
  return vec4(1.0);
}

// Build the tangent basis from interpolated attributes or screen-space derivatives.
mat3 getTBN(vec2 uv)
{
#ifndef HAS_TANGENTS
  vec3 pos_dx = dFdx(pbr_vPosition);
  vec3 pos_dy = dFdy(pbr_vPosition);
  vec3 tex_dx = dFdx(vec3(uv, 0.0));
  vec3 tex_dy = dFdy(vec3(uv, 0.0));
  float uvDeterminant = tex_dx.s * tex_dy.t - tex_dy.s * tex_dx.t;
  // Texture coordinates that do not vary across the pixel give no tangent direction, and the
  // division would be 0 / 0. Constant or collapsed UVs and a missing TEXCOORD_0 all do this.
  // Use the screen-space x direction instead, as the Khronos sample renderer does, so the
  // normal stays finite.
  vec3 t = pos_dx;
  if (uvDeterminant != 0.0) {
    t = (tex_dy.t * pos_dx - tex_dx.t * pos_dy) / uvDeterminant;
  }

#ifdef HAS_NORMALS
  vec3 ng = normalize(pbr_vNormal);
#else
  vec3 ng = cross(pos_dx, pos_dy);
#endif

  t = t - ng * dot(ng, t);
  // The fallback derivative can be parallel to an authored shading normal. Rounding then leaves a
  // tiny residual instead of zero, so compare it with the derivative it was projected from.
  if (uvDeterminant == 0.0 && dot(t, t) <= 1.0e-6 * dot(pos_dx, pos_dx)) {
    vec3 axis = abs(ng.x) < 0.5 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    t = cross(ng, axis);
  }
  t = normalize(t);
  vec3 b = normalize(cross(ng, t));
  mat3 tbn = mat3(t, b, ng);
#else // HAS_TANGENTS
  mat3 tbn = pbr_vTBN;
#endif

#ifdef DOUBLE_SIDED
#ifdef HAS_NORMALS
  // Derivative normals already face the viewer; only flip an authored basis.
  if (!gl_FrontFacing) tbn = mat3(-tbn[0], -tbn[1], -tbn[2]);
#endif
#endif
  return tbn;
}

// Find the normal for this fragment, pulling either from a predefined normal map
// or from the interpolated mesh normal and tangent attributes.
vec3 getMappedNormal(sampler2D normalSampler, mat3 tbn, float normalScale, vec2 uv)
{
  vec3 n = texture(normalSampler, uv).rgb;
  return normalize(tbn * ((2.0 * n - 1.0) * vec3(normalScale, normalScale, 1.0)));
}

vec3 getNormal(mat3 tbn, vec2 uv)
{
  // The tbn matrix is linearly interpolated, so we need to re-normalize
  vec3 n = normalize(tbn[2].xyz);
#ifdef HAS_NORMALMAP
  if (pbrMaterial.normalMapEnabled) {
    n = getMappedNormal(pbr_normalSampler, tbn, pbrMaterial.normalScale, uv);
  }
#endif

#ifdef HAS_BUMPMAP
  vec2 bumpUV = getMaterialUV(pbrMaterial.bumpUVSet, pbrMaterial.bumpUVTransform);
  vec2 bumpTexelSize = 1.0 / vec2(textureSize(pbr_bumpSampler, 0));
  float bumpHeight = texture(pbr_bumpSampler, bumpUV).r;
  vec2 bumpGradient = vec2(
    texture(pbr_bumpSampler, bumpUV + vec2(bumpTexelSize.x, 0.0)).r - bumpHeight,
    texture(pbr_bumpSampler, bumpUV + vec2(0.0, bumpTexelSize.y)).r - bumpHeight
  );
  n = normalize(n - pbrMaterial.bumpFactor *
    (tbn[0] * bumpGradient.x + tbn[1] * bumpGradient.y));
#endif

  return n;
}

vec3 getClearcoatNormal(mat3 tbn, vec3 baseNormal, vec2 uv)
{
#ifdef HAS_CLEARCOATNORMALMAP
  return getMappedNormal(pbr_clearcoatNormalSampler, tbn, 1.0, uv);
#else
  return baseNormal;
#endif
}

// Calculation of the lighting contribution from an optional Image Based Light source.
// Precomputed Environment Maps are required uniform inputs and are computed as outlined in [1].
// See our README.md on Environment Maps [3] for additional discussion.
#ifdef USE_IBL
/** Maps a shading-space direction into the cubemap basis, then applies environment yaw. */
vec3 pbr_getEnvironmentDirection(vec3 direction, mat3 shadingToEnvironment) {
  vec3 environmentDirection = shadingToEnvironment * direction;
#ifdef USE_SCENE_ENVIRONMENT
  float rotationSine = sin(pbrScene.environmentRotation);
  float rotationCosine = cos(pbrScene.environmentRotation);
  mat2 environmentRotation = mat2(rotationCosine, rotationSine, -rotationSine, rotationCosine);
  return vec3(environmentRotation * environmentDirection.xz, environmentDirection.y).xzy;
#else
  return environmentDirection;
#endif
}

vec3 getIBLContribution(PBRInfo pbrInfo, vec3 n, vec3 reflection, mat3 shadingToEnvironment)
{
#ifdef USE_SCENE_ENVIRONMENT
  float maximumMipLevel = max(pbrScene.environmentMipCount - 1.0, 0.0);
#else
  float maximumMipLevel = 9.0;
#endif
  vec3 environmentNormal = pbr_getEnvironmentDirection(n, shadingToEnvironment);
  vec3 environmentReflection = pbr_getEnvironmentDirection(reflection, shadingToEnvironment);
  float lod = pbrInfo.perceptualRoughness * maximumMipLevel;
  // retrieve a scale and bias to F0. See [1], Figure 3
  vec4 brdfSample = texture(pbr_brdfLUT,
    vec2(pbrInfo.NdotV, 1.0 - pbrInfo.perceptualRoughness));
  vec4 diffuseSample = texture(pbr_diffuseEnvSampler, environmentNormal);

#ifdef USE_TEX_LOD
  vec4 specularSample = textureLod(pbr_specularEnvSampler, environmentReflection, lod);
#else
  vec4 specularSample = texture(pbr_specularEnvSampler, environmentReflection);
#endif

#ifdef USE_SCENE_ENVIRONMENT
  vec3 brdf = brdfSample.rgb;
  vec3 diffuseLight = diffuseSample.rgb;
  vec3 specularLight = specularSample.rgb;
#else
  vec3 brdf = SRGBtoLINEAR(brdfSample).rgb;
  vec3 diffuseLight = SRGBtoLINEAR(diffuseSample).rgb;
  vec3 specularLight = SRGBtoLINEAR(specularSample).rgb;
#endif

  vec3 diffuse = diffuseLight * pbrInfo.diffuseColor;
  vec3 specular = specularLight * (pbrInfo.specularColor * brdf.x + brdf.y);

  // For presentation, this allows us to disable IBL terms
  diffuse *= pbrMaterial.scaleIBLAmbient.x;
  specular *= pbrMaterial.scaleIBLAmbient.y;

#ifdef USE_SCENE_ENVIRONMENT
  return (diffuse + specular) * max(pbrScene.environmentIntensity, 0.0);
#else
  return diffuse + specular;
#endif
}
#endif

// Basic Lambertian diffuse
// Implementation from Lambert's Photometria https://archive.org/details/lambertsphotome00lambgoog
// See also [1], Equation 1
vec3 diffuse(PBRInfo pbrInfo)
{
  return pbrInfo.diffuseColor / M_PI;
}

// The following equation models the Fresnel reflectance term of the spec equation (aka F())
// Implementation of fresnel from [4], Equation 15
vec3 specularReflection(PBRInfo pbrInfo)
{
  return pbrInfo.reflectance0 +
    (pbrInfo.reflectance90 - pbrInfo.reflectance0) *
    pow(clamp(1.0 - pbrInfo.VdotH, 0.0, 1.0), 5.0);
}

// This calculates the specular geometric attenuation (aka G()),
// where rougher material will reflect less light back to the viewer.
// This implementation is based on [1] Equation 4, and we adopt their modifications to
// alphaRoughness as input as originally proposed in [2].
float geometricOcclusion(PBRInfo pbrInfo)
{
  float NdotL = pbrInfo.NdotL;
  float NdotV = pbrInfo.NdotV;
  float r = pbrInfo.alphaRoughness;

  float attenuationL = 2.0 * NdotL / (NdotL + sqrt(r * r + (1.0 - r * r) * (NdotL * NdotL)));
  float attenuationV = 2.0 * NdotV / (NdotV + sqrt(r * r + (1.0 - r * r) * (NdotV * NdotV)));
  return attenuationL * attenuationV;
}

// The following equation(s) model the distribution of microfacet normals across
// the area being drawn (aka D())
// Implementation from "Average Irregularity Representation of a Roughened Surface
// for Ray Reflection" by T. S. Trowbridge, and K. P. Reitz
// Follows the distribution function recommended in the SIGGRAPH 2013 course notes
// from EPIC Games [1], Equation 3.
float microfacetDistribution(PBRInfo pbrInfo)
{
  float roughnessSq = pbrInfo.alphaRoughness * pbrInfo.alphaRoughness;
  float f = (pbrInfo.NdotH * roughnessSq - pbrInfo.NdotH) * pbrInfo.NdotH + 1.0;
  return roughnessSq / (M_PI * f * f);
}

float maxComponent(vec3 value)
{
  return max(max(value.r, value.g), value.b);
}

float getDielectricF0(float ior)
{
  float clampedIor = max(ior, 1.0);
  float ratio = (clampedIor - 1.0) / (clampedIor + 1.0);
  return ratio * ratio;
}

vec2 normalizeDirection(vec2 direction)
{
  float directionLength = length(direction);
  return directionLength > 0.0001 ? direction / directionLength : vec2(1.0, 0.0);
}

vec2 rotateDirection(vec2 direction, float rotation)
{
  float s = sin(rotation);
  float c = cos(rotation);
  return vec2(direction.x * c - direction.y * s, direction.x * s + direction.y * c);
}

vec3 encodeLinearSRGB(vec3 linearColor)
{
  vec3 positiveColor = max(linearColor, vec3(0.0));
  return mix(
    positiveColor * 12.92,
    1.055 * pow(positiveColor, vec3(1.0 / 2.4)) - 0.055,
    greaterThan(positiveColor, vec3(0.0031308))
  );
}

vec3 toneMapKhronosPBRNeutral(vec3 color)
{
  const float startCompression = 0.76;
  float darkestChannel = min(color.r, min(color.g, color.b));
  float offset = darkestChannel < 0.08
    ? darkestChannel - 6.25 * darkestChannel * darkestChannel
    : 0.04;
  color -= vec3(offset);

  float peak = maxComponent(color);
  if (peak < startCompression) {
    return color;
  }

  float compressionRange = 1.0 - startCompression;
  float compressedPeak = 1.0 - compressionRange * compressionRange /
    (peak + compressionRange - startCompression);
  color *= compressedPeak / max(peak, 0.0001);
  float desaturation = 1.0 - 1.0 / (0.15 * (peak - compressedPeak) + 1.0);
  return mix(color, vec3(compressedPeak), desaturation);
}

vec3 applySceneColorManagement(vec3 sceneColor)
{
#ifdef USE_SCENE_COLOR_MANAGEMENT
  vec3 color = max(sceneColor, vec3(0.0)) * max(pbrScene.exposure, 0.0);
  if (pbrScene.toneMapMode == 1) {
    color /= vec3(1.0) + color;
  } else if (pbrScene.toneMapMode == 2) {
    color = toneMapKhronosPBRNeutral(color);
  } else if (pbrScene.toneMapMode == 3) {
    color = clamp(
      (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14),
      vec3(0.0),
      vec3(1.0)
    );
  }
  return pbrScene.outputEncoding == 0 ? color : encodeLinearSRGB(color);
#else
  return pow(max(sceneColor, vec3(0.0)), vec3(1.0 / 2.2));
#endif
}

float dielectricSchlick(float reflectance, float cosine)
{
  return reflectance + (1.0 - reflectance) * pow(clamp(1.0 - cosine, 0.0, 1.0), 5.0);
}

vec3 evaluateIridescenceSensitivity(float opticalPathDifference, vec3 phaseShift)
{
  float phase = 2.0 * M_PI * opticalPathDifference * 1.0e-9;
  vec3 sensitivity = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
  vec3 position = vec3(1.6810e6, 1.7953e6, 2.2084e6);
  vec3 variance = vec3(4.3278e9, 9.3046e9, 6.6121e9);
  vec3 xyz = sensitivity * sqrt(2.0 * M_PI * variance) *
    cos(position * phase + phaseShift) * exp(-phase * phase * variance);
  xyz.x += 9.7470e-14 * sqrt(2.0 * M_PI * 4.5282e9) *
    cos(2.2399e6 * phase + phaseShift.x) * exp(-4.5282e9 * phase * phase);
  xyz /= 1.0685e-7;
  return mat3(
    3.2404542, -0.9692660, 0.0556434,
    -1.5371385, 1.8760108, -0.2040259,
    -0.4985314, 0.0415560, 1.0572252
  ) * xyz;
}

vec3 getIridescenceTint(float iridescence, float thickness, float NdotV, vec3 baseReflectance)
{
  if (iridescence <= 0.0 || thickness <= 0.0) {
    return baseReflectance;
  }

  float filmIor = max(pbrMaterial.iridescenceIor, 1.0);
  float sineSquared = (1.0 - NdotV * NdotV) / (filmIor * filmIor);
  float cosineSquared = 1.0 - sineSquared;
  if (cosineSquared <= 0.0) {
    return mix(baseReflectance, vec3(1.0), iridescence);
  }
  float filmCosine = sqrt(cosineSquared);
  float firstInterfaceReflectance = dielectricSchlick(getDielectricF0(filmIor), NdotV);
  float transmittedEnergy = 1.0 - firstInterfaceReflectance;

  vec3 baseIor = (vec3(1.0) + sqrt(clamp(baseReflectance, vec3(0.0), vec3(0.9999)))) /
    (vec3(1.0) - sqrt(clamp(baseReflectance, vec3(0.0), vec3(0.9999))));
  vec3 secondInterfaceF0 = (baseIor - vec3(filmIor)) / (baseIor + vec3(filmIor));
  secondInterfaceF0 *= secondInterfaceF0;
  vec3 secondInterfaceReflectance = secondInterfaceF0 +
    (vec3(1.0) - secondInterfaceF0) * pow(1.0 - filmCosine, 5.0);
  vec3 phaseShift = vec3(M_PI);
  phaseShift += mix(vec3(0.0), vec3(M_PI), lessThan(baseIor, vec3(filmIor)));
  float opticalPathDifference = 2.0 * filmIor * thickness * filmCosine;
  vec3 combinedReflectance = clamp(
    firstInterfaceReflectance * secondInterfaceReflectance,
    vec3(0.00001),
    vec3(0.9999)
  );
  vec3 recurringAmplitude = sqrt(combinedReflectance);
  vec3 interfaceResponse = transmittedEnergy * transmittedEnergy * secondInterfaceReflectance /
    (vec3(1.0) - combinedReflectance);
  vec3 reflectedSpectrum = vec3(firstInterfaceReflectance) + interfaceResponse;
  vec3 harmonicAmplitude = interfaceResponse - vec3(transmittedEnergy);
  for (int harmonic = 1; harmonic <= 2; harmonic++) {
    harmonicAmplitude *= recurringAmplitude;
    reflectedSpectrum += harmonicAmplitude * 2.0 * evaluateIridescenceSensitivity(
      float(harmonic) * opticalPathDifference,
      float(harmonic) * phaseShift
    );
  }
  return mix(baseReflectance, clamp(reflectedSpectrum, vec3(0.0), vec3(1.0)), iridescence);
}

vec3 getVolumeAttenuation(float thickness)
{
  if (thickness <= 0.0) {
    return vec3(1.0);
  }

  vec3 attenuationCoefficient =
    -log(max(pbrMaterial.attenuationColor, vec3(0.0001))) /
    max(pbrMaterial.attenuationDistance, 0.0001);
  return exp(-attenuationCoefficient * thickness);
}

// KHR_materials_volume_scatter is an active draft. This evaluates a local,
// thickness-aware single-scattering approximation rather than random walk.
vec3 getDiffuseTransmissionAttenuation(
  PBRInfo pbrInfo,
  vec3 multiscatterColor,
  float thickness
)
{
  vec3 volumeAttenuation = getVolumeAttenuation(thickness);
  float scatteringStrength = maxComponent(multiscatterColor);
  if (thickness <= 0.0 || scatteringStrength <= 0.0001) {
    return volumeAttenuation;
  }

  float anisotropy = clamp(pbrMaterial.scatterAnisotropy, -0.95, 0.95);
  float scatteringCosine = clamp(dot(-pbrInfo.v, pbrInfo.l), -1.0, 1.0);
  float phaseDenominator = max(
    1.0 + anisotropy * anisotropy - 2.0 * anisotropy * scatteringCosine,
    0.0001
  );
  float phaseWeight = clamp(
    (1.0 - anisotropy * anisotropy) / pow(phaseDenominator, 1.5),
    0.0,
    4.0
  );
  float scatteringDepth = thickness / max(pbrMaterial.attenuationDistance, 0.0001);
  float scatteringProbability = 1.0 - exp(-scatteringDepth);
  vec3 scatteringColor = clamp(multiscatterColor, vec3(0.0), vec3(1.0));
  return mix(
    volumeAttenuation,
    volumeAttenuation * mix(vec3(1.0), scatteringColor * phaseWeight, scatteringColor),
    scatteringProbability
  );
}

vec3 calculateDiffuseTransmissionLight(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 diffuseTransmissionColor,
  float diffuseTransmission,
  vec3 multiscatterColor,
  float thickness
)
{
  float oppositeHemisphere = max(dot(-pbrInfo.n, pbrInfo.l), 0.0);
  if (oppositeHemisphere <= 0.0 || diffuseTransmission <= 0.0) {
    return vec3(0.0);
  }

  vec3 nonReflectedEnergy = vec3(1.0) - clamp(pbrInfo.reflectance0, vec3(0.0), vec3(1.0));
  vec3 attenuatedColor = getDiffuseTransmissionAttenuation(
    pbrInfo,
    multiscatterColor,
    thickness
  );
  return lightColor * diffuseTransmissionColor * nonReflectedEnergy *
    attenuatedColor * (diffuseTransmission * oppositeHemisphere / M_PI);
}

#ifdef USE_IBL
vec3 calculateDiffuseTransmissionIBL(
  PBRInfo pbrInfo,
  vec3 diffuseTransmissionColor,
  float diffuseTransmission,
  vec3 multiscatterColor,
  float thickness,
  mat3 shadingToEnvironment
)
{
  if (diffuseTransmission <= 0.0) {
    return vec3(0.0);
  }

  vec3 oppositeNormal = pbr_getEnvironmentDirection(-pbrInfo.n, shadingToEnvironment);
#ifdef USE_SCENE_ENVIRONMENT
  vec3 environmentColor = texture(pbr_diffuseEnvSampler, oppositeNormal).rgb *
    max(pbrScene.environmentIntensity, 0.0);
#else
  vec3 environmentColor = SRGBtoLINEAR(texture(pbr_diffuseEnvSampler, oppositeNormal)).rgb;
#endif
  vec3 nonReflectedEnergy = vec3(1.0) - clamp(pbrInfo.reflectance0, vec3(0.0), vec3(1.0));
  return environmentColor * diffuseTransmissionColor * nonReflectedEnergy *
    getDiffuseTransmissionAttenuation(pbrInfo, multiscatterColor, thickness) *
    diffuseTransmission * pbrMaterial.scaleIBLAmbient.x;
}
#endif

#ifdef USE_TRANSMISSION_FRAMEBUFFER
vec3 sampleTransmittedSceneColor(
  vec3 position,
  vec3 normal,
  vec3 viewDirection,
  float thickness,
  float perceptualRoughness,
  float indexOfRefraction
)
{
  vec3 refractionDirection = refract(
    -viewDirection,
    normal,
    1.0 / max(indexOfRefraction, 1.0)
  );
  vec3 refractedPosition = position + refractionDirection * thickness;
  vec4 clipPosition = pbrScene.projectionMatrix *
    pbrScene.viewMatrix * vec4(refractedPosition, 1.0);
  vec2 textureCoordinate = clipPosition.xy / max(clipPosition.w, 0.0001) * 0.5 + 0.5;
  textureCoordinate = clamp(textureCoordinate, vec2(0.001), vec2(0.999));

  vec2 blurRadius = perceptualRoughness * perceptualRoughness * 8.0 /
    max(pbrScene.framebufferSize, vec2(1.0));
  vec3 sceneColor = texture(pbr_transmissionFramebufferSampler, textureCoordinate).rgb * 0.4;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate + vec2(blurRadius.x, 0.0)
  ).rgb * 0.15;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate - vec2(blurRadius.x, 0.0)
  ).rgb * 0.15;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate + vec2(0.0, blurRadius.y)
  ).rgb * 0.15;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate - vec2(0.0, blurRadius.y)
  ).rgb * 0.15;
  return max(sceneColor, vec3(0.0));
}

vec3 getTransmittedSceneColor(
  vec3 position,
  vec3 normal,
  vec3 viewDirection,
  float thickness,
  float perceptualRoughness
)
{
  if (pbrMaterial.dispersion <= 0.0) {
    return sampleTransmittedSceneColor(
      position,
      normal,
      viewDirection,
      thickness,
      perceptualRoughness,
      pbrMaterial.ior
    );
  }

  float halfSpread = (max(pbrMaterial.ior, 1.0) - 1.0) * 0.025 * pbrMaterial.dispersion;
  vec3 indicesOfRefraction = max(
    vec3(pbrMaterial.ior - halfSpread, pbrMaterial.ior, pbrMaterial.ior + halfSpread),
    vec3(1.0)
  );
  return vec3(
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.r
    ).r,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.g
    ).g,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.b
    ).b
  );
}
#endif

PBRInfo createClearcoatPBRInfo(PBRInfo basePBRInfo, vec3 clearcoatNormal, float clearcoatRoughness)
{
  float perceptualRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
  float alphaRoughness = perceptualRoughness * perceptualRoughness;
  float NdotV = clamp(abs(dot(clearcoatNormal, basePBRInfo.v)), 0.001, 1.0);

  return PBRInfo(
    basePBRInfo.NdotL,
    NdotV,
    basePBRInfo.NdotH,
    basePBRInfo.LdotH,
    basePBRInfo.VdotH,
    perceptualRoughness,
    0.0,
    vec3(0.04),
    vec3(1.0),
    alphaRoughness,
    vec3(0.0),
    vec3(0.04),
    clearcoatNormal,
    basePBRInfo.v,
    basePBRInfo.l,
    basePBRInfo.h
  );
}

vec3 calculateClearcoatContribution(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 clearcoatNormal,
  float clearcoatFactor,
  float clearcoatRoughness
) {
  if (clearcoatFactor <= 0.0) {
    return vec3(0.0);
  }

  PBRInfo clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return calculateFinalColor(clearcoatPBRInfo, lightColor) * clearcoatFactor;
}

#ifdef USE_IBL
vec3 calculateClearcoatIBLContribution(
  PBRInfo pbrInfo,
  vec3 clearcoatNormal,
  vec3 reflection,
  float clearcoatFactor,
  float clearcoatRoughness,
  mat3 shadingToEnvironment
) {
  if (clearcoatFactor <= 0.0) {
    return vec3(0.0);
  }

  PBRInfo clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return getIBLContribution(clearcoatPBRInfo, clearcoatNormal, reflection, shadingToEnvironment) * clearcoatFactor;
}
#endif

vec3 calculateSheenContribution(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 sheenColor,
  float sheenRoughness
) {
  if (maxComponent(sheenColor) <= 0.0) {
    return vec3(0.0);
  }

  float alpha = max(sheenRoughness * sheenRoughness, 0.0001);
  float inverseAlpha = 1.0 / alpha;
  float sineSquared = max(1.0 - pbrInfo.NdotH * pbrInfo.NdotH, 0.0);
  float distribution = (2.0 + inverseAlpha) * pow(sineSquared, inverseAlpha * 0.5) /
    (2.0 * M_PI);
  float visibility = 1.0 / max(
    4.0 * (pbrInfo.NdotL + pbrInfo.NdotV - pbrInfo.NdotL * pbrInfo.NdotV),
    0.0001
  );
  return pbrInfo.NdotL * lightColor * sheenColor * distribution * visibility *
    (1.0 - pbrInfo.metalness);
}

vec3 calculateAnisotropicLightColor(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 anisotropyTangent,
  float anisotropyStrength
) {
  if (anisotropyStrength <= 0.0) {
    return calculateFinalColor(pbrInfo, lightColor);
  }

  vec3 anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  float tangentRoughness = mix(
    pbrInfo.alphaRoughness,
    1.0,
    anisotropyStrength * anisotropyStrength
  );
  float bitangentRoughness = clamp(pbrInfo.alphaRoughness, 0.001, 1.0);
  float roughnessProduct = tangentRoughness * bitangentRoughness;
  vec3 distributionVector = vec3(
    bitangentRoughness * dot(anisotropyTangent, pbrInfo.h),
    tangentRoughness * dot(anisotropyBitangent, pbrInfo.h),
    roughnessProduct * pbrInfo.NdotH
  );
  float distributionFactor = roughnessProduct /
    max(dot(distributionVector, distributionVector), 1.0e-20);
  float distribution = roughnessProduct * distributionFactor * distributionFactor / M_PI;
  float viewMask = pbrInfo.NdotL * length(vec3(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.v),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.v),
    pbrInfo.NdotV
  ));
  float lightMask = pbrInfo.NdotV * length(vec3(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.l),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.l),
    pbrInfo.NdotL
  ));
  float visibility = clamp(0.5 / max(viewMask + lightMask, 0.000001), 0.0, 1.0);
  vec3 fresnel = specularReflection(pbrInfo);
  vec3 diffuseContribution = (vec3(1.0) - fresnel) * diffuse(pbrInfo);
  return pbrInfo.NdotL * lightColor *
    (diffuseContribution + fresnel * distribution * visibility);
}

vec3 getAnisotropicReflection(PBRInfo pbrInfo, vec3 anisotropyTangent, float anisotropyStrength)
{
  if (anisotropyStrength <= 0.0) {
    return -normalize(reflect(pbrInfo.v, pbrInfo.n));
  }
  vec3 anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  vec3 anisotropicNormal = normalize(cross(anisotropyBitangent, pbrInfo.v));
  anisotropicNormal = normalize(cross(anisotropicNormal, anisotropyBitangent));
  float bend = anisotropyStrength * (1.0 - pbrInfo.perceptualRoughness);
  return -normalize(reflect(pbrInfo.v, normalize(mix(pbrInfo.n, anisotropicNormal, bend))));
}

vec3 calculateMaterialLightColor(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 clearcoatNormal,
  float clearcoatFactor,
  float clearcoatRoughness,
  vec3 sheenColor,
  float sheenRoughness,
  vec3 anisotropyTangent,
  float anisotropyStrength
) {
  vec3 color = calculateAnisotropicLightColor(
    pbrInfo,
    lightColor,
    anisotropyTangent,
    anisotropyStrength
  );
  color += calculateClearcoatContribution(
    pbrInfo,
    lightColor,
    clearcoatNormal,
    clearcoatFactor,
    clearcoatRoughness
  );
  color += calculateSheenContribution(pbrInfo, lightColor, sheenColor, sheenRoughness);
  return color;
}

void PBRInfo_setAmbientLight(inout PBRInfo pbrInfo) {
  pbrInfo.NdotL = 1.0;
  pbrInfo.NdotH = 0.0;
  pbrInfo.LdotH = 0.0;
  pbrInfo.VdotH = 1.0;
  pbrInfo.l = pbrInfo.n;
  pbrInfo.h = pbrInfo.n;
}

void PBRInfo_setDirectionalLight(inout PBRInfo pbrInfo, vec3 lightDirection) {
  vec3 n = pbrInfo.n;
  vec3 v = pbrInfo.v;
  vec3 l = normalize(lightDirection);             // Vector from surface point to light
  vec3 h = normalize(l+v);                        // Half vector between both l and v

  pbrInfo.NdotL = clamp(dot(n, l), 0.001, 1.0);
  pbrInfo.NdotH = clamp(dot(n, h), 0.0, 1.0);
  pbrInfo.LdotH = clamp(dot(l, h), 0.0, 1.0);
  pbrInfo.VdotH = clamp(dot(v, h), 0.0, 1.0);
  pbrInfo.l = l;
  pbrInfo.h = h;
}

void PBRInfo_setPointLight(inout PBRInfo pbrInfo, PointLight pointLight) {
  vec3 light_direction = normalize(pointLight.position - pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

void PBRInfo_setSpotLight(inout PBRInfo pbrInfo, SpotLight spotLight) {
  vec3 light_direction = normalize(spotLight.position - pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

vec3 calculateFinalColor(PBRInfo pbrInfo, vec3 lightColor) {
  // Calculate the shading terms for the microfacet specular shading model
  vec3 F = specularReflection(pbrInfo);
  float G = geometricOcclusion(pbrInfo);
  float D = microfacetDistribution(pbrInfo);

  // Calculation of analytical lighting contribution
  vec3 diffuseContrib = (1.0 - F) * diffuse(pbrInfo);
  vec3 specContrib = F * G * D / (4.0 * pbrInfo.NdotL * pbrInfo.NdotV);
  // Obtain final intensity as reflectance (BRDF) scaled by the energy of the light (cosine law)
  return pbrInfo.NdotL * lightColor * (diffuseContrib + specContrib);
}

// Visibility for the first four spotlights; environment and other lights are unaffected.
float pbr_ambientVisibility = 1.0;

#ifdef ALPHA_CUTOFF
void pbr_applyAlphaCutoff(float alpha) {
#ifdef ALPHA_VARIANTS
  // A shared variant shader must also accept materials that do not use a mask.
  if (pbrMaterial.alphaCutoffEnabled && alpha < pbrMaterial.alphaCutoff) {discard;}
#else
  if (alpha < pbrMaterial.alphaCutoff) {discard;}
#endif
}
#endif

/**
 * Evaluates PBR with explicit view and environment coordinates and light visibility.
 * @param vertexColor - Linear vertex color multiplied into the base color.
 * @param viewDirection - Direction from the surface toward the eye, in shading space.
 * @param shadingToEnvironment - Rotation applied to environment directions before scene yaw.
 * @param directionalVisibility - Visibility of the directional light contribution.
 * @param pointVisibility - Visibility of the first four point lights.
 * @param spotVisibility - Visibility of the first four spotlights.
 */
vec4 pbr_filterColorWithViewAndShadows(vec4 vertexColor, vec3 viewDirection, mat3 shadingToEnvironment, float directionalVisibility, vec4 pointVisibility, vec4 spotVisibility)
{
  vec2 normalUV = getMaterialUV(pbrMaterial.normalUVSet, pbrMaterial.normalUVTransform);
  vec2 occlusionUV = getMaterialUV(pbrMaterial.occlusionUVSet, pbrMaterial.occlusionUVTransform);
  vec2 emissiveUV = getMaterialUV(pbrMaterial.emissiveUVSet, pbrMaterial.emissiveUVTransform);
  vec2 lightmapUV = getMaterialUV(pbrMaterial.lightmapUVSet, pbrMaterial.lightmapUVTransform);
  vec2 specularColorUV = getMaterialUV(
    pbrMaterial.specularColorUVSet,
    pbrMaterial.specularColorUVTransform
  );
  vec2 specularIntensityUV = getMaterialUV(
    pbrMaterial.specularIntensityUVSet,
    pbrMaterial.specularIntensityUVTransform
  );
  vec2 transmissionUV = getMaterialUV(
    pbrMaterial.transmissionUVSet,
    pbrMaterial.transmissionUVTransform
  );
  vec2 thicknessUV = getMaterialUV(pbrMaterial.thicknessUVSet, pbrMaterial.thicknessUVTransform);
  vec2 clearcoatUV = getMaterialUV(pbrMaterial.clearcoatUVSet, pbrMaterial.clearcoatUVTransform);
  vec2 clearcoatRoughnessUV = getMaterialUV(
    pbrMaterial.clearcoatRoughnessUVSet,
    pbrMaterial.clearcoatRoughnessUVTransform
  );
  vec2 clearcoatNormalUV = getMaterialUV(
    pbrMaterial.clearcoatNormalUVSet,
    pbrMaterial.clearcoatNormalUVTransform
  );
  vec2 sheenColorUV = getMaterialUV(
    pbrMaterial.sheenColorUVSet,
    pbrMaterial.sheenColorUVTransform
  );
  vec2 sheenRoughnessUV = getMaterialUV(
    pbrMaterial.sheenRoughnessUVSet,
    pbrMaterial.sheenRoughnessUVTransform
  );
  vec2 iridescenceUV = getMaterialUV(
    pbrMaterial.iridescenceUVSet,
    pbrMaterial.iridescenceUVTransform
  );
  vec2 iridescenceThicknessUV = getMaterialUV(
    pbrMaterial.iridescenceThicknessUVSet,
    pbrMaterial.iridescenceThicknessUVTransform
  );
  vec2 anisotropyUV = getMaterialUV(
    pbrMaterial.anisotropyUVSet,
    pbrMaterial.anisotropyUVTransform
  );
  vec2 diffuseTransmissionUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionUVSet,
    pbrMaterial.diffuseTransmissionUVTransform
  );
  vec2 diffuseTransmissionColorUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionColorUVSet,
    pbrMaterial.diffuseTransmissionColorUVTransform
  );
  vec2 multiscatterColorUV = getMaterialUV(
    pbrMaterial.multiscatterColorUVSet,
    pbrMaterial.multiscatterColorUVTransform
  );

  // The albedo may be defined from a base texture or a flat color
  vec4 baseColor = pbr_sampleBaseColorMap() * pbrMaterial.baseColorFactor * vertexColor;

#ifdef ALPHA_CUTOFF
  pbr_applyAlphaCutoff(baseColor.a);
#endif
#ifdef ALPHA_VARIANTS
  // OPAQUE and surviving MASK fragments retain only the caller's opacity.
  if (!pbrMaterial.alphaBlendEnabled) {
    baseColor.a = vertexColor.a;
  }
#else
#ifdef ALPHA_CUTOFF
  if (pbrMaterial.alphaCutoffEnabled) {
    baseColor.a = vertexColor.a;
  }
#endif
#endif
#ifdef ALPHA_OPAQUE
  // glTF OPAQUE: the material's alpha is ignored. The caller's vertex color alpha stays.
  baseColor.a = vertexColor.a;
#endif

  vec3 color = vec3(0, 0, 0);

  float transmission = 0.0;

  vec3 lightmapIrradiance = vec3(0.0);
#ifdef HAS_LIGHTMAP
  if (pbrMaterial.lightmapMapEnabled) {
    lightmapIrradiance = texture(pbr_lightmapSampler, lightmapUV).rgb * pbrMaterial.lightmapIntensity;
  }
#endif

  if(pbrMaterial.unlit){
    color.rgb = baseColor.rgb;
#ifdef HAS_LIGHTMAP
    if (pbrMaterial.lightmapMapEnabled) {
      color *= lightmapIrradiance / M_PI * pbr_ambientVisibility;
#ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled) {
        float ao = texture(pbr_occlusionSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
#endif
    }
#endif
  }
  else{
    // Metallic and Roughness material properties are packed together
    // In glTF, these factors can be specified by fixed scalar values
    // or from a metallic-roughness map
    // Roughness is stored in green and metallic in blue.
    vec4 metallicRoughnessSample = pbr_sampleMetallicRoughnessMap();
    float perceptualRoughness = metallicRoughnessSample.g * pbrMaterial.metallicRoughnessValues.y;
    float metallic = metallicRoughnessSample.b * pbrMaterial.metallicRoughnessValues.x;
    perceptualRoughness = clamp(perceptualRoughness, c_MinRoughness, 1.0);
    metallic = clamp(metallic, 0.0, 1.0);
    mat3 tbn = getTBN(normalUV);
    vec3 n = getNormal(tbn, normalUV);                          // normal at surface point
    perceptualRoughness = widenSpecularRoughness(perceptualRoughness, n);
    vec3 v = normalize(viewDirection);  // Vector from surface point to camera
    float NdotV = clamp(abs(dot(n, v)), 0.001, 1.0);
#ifdef USE_MATERIAL_EXTENSIONS
    bool useExtendedPBR =
      pbrMaterial.specularColorMapEnabled ||
      pbrMaterial.specularIntensityMapEnabled ||
      abs(pbrMaterial.specularIntensityFactor - 1.0) > 0.0001 ||
      maxComponent(abs(pbrMaterial.specularColorFactor - vec3(1.0))) > 0.0001 ||
      abs(pbrMaterial.ior - 1.5) > 0.0001 ||
      pbrMaterial.dispersion > 0.0001 ||
      pbrMaterial.transmissionMapEnabled ||
      pbrMaterial.transmissionFactor > 0.0001 ||
      pbrMaterial.diffuseTransmissionMapEnabled ||
      pbrMaterial.diffuseTransmissionColorMapEnabled ||
      pbrMaterial.diffuseTransmissionFactor > 0.0001 ||
      pbrMaterial.multiscatterColorMapEnabled ||
      maxComponent(pbrMaterial.multiscatterColorFactor) > 0.0001 ||
      pbrMaterial.clearcoatMapEnabled ||
      pbrMaterial.clearcoatRoughnessMapEnabled ||
      pbrMaterial.clearcoatFactor > 0.0001 ||
      pbrMaterial.clearcoatRoughnessFactor > 0.0001 ||
      pbrMaterial.sheenColorMapEnabled ||
      pbrMaterial.sheenRoughnessMapEnabled ||
      maxComponent(pbrMaterial.sheenColorFactor) > 0.0001 ||
      pbrMaterial.sheenRoughnessFactor > 0.0001 ||
      pbrMaterial.iridescenceMapEnabled ||
      pbrMaterial.iridescenceFactor > 0.0001 ||
      abs(pbrMaterial.iridescenceIor - 1.3) > 0.0001 ||
      abs(pbrMaterial.iridescenceThicknessRange.x - 100.0) > 0.0001 ||
      abs(pbrMaterial.iridescenceThicknessRange.y - 400.0) > 0.0001 ||
      pbrMaterial.anisotropyMapEnabled ||
      pbrMaterial.anisotropyStrength > 0.0001 ||
      abs(pbrMaterial.anisotropyRotation) > 0.0001 ||
      length(pbrMaterial.anisotropyDirection - vec2(1.0, 0.0)) > 0.0001;
#else
    bool useExtendedPBR = false;
#endif

    if (!useExtendedPBR) {
      // Keep the baseline metallic-roughness implementation byte-for-byte equivalent in behavior.
      float alphaRoughness = perceptualRoughness * perceptualRoughness;

      vec3 f0 = vec3(0.04);
      vec3 diffuseColor = baseColor.rgb * (vec3(1.0) - f0);
      diffuseColor *= 1.0 - metallic;
      vec3 specularColor = mix(f0, baseColor.rgb, metallic);

      float reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);
      float reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
      vec3 specularEnvironmentR0 = specularColor.rgb;
      vec3 specularEnvironmentR90 = vec3(1.0, 1.0, 1.0) * reflectance90;
      vec3 reflection = -normalize(reflect(v, n));

      PBRInfo pbrInfo = PBRInfo(
        0.0, // NdotL
        NdotV,
        0.0, // NdotH
        0.0, // LdotH
        0.0, // VdotH
        perceptualRoughness,
        metallic,
        specularEnvironmentR0,
        specularEnvironmentR90,
        alphaRoughness,
        diffuseColor,
        specularColor,
        n,
        v,
        n,
        n
      );

#ifdef USE_LIGHTS
      PBRInfo_setAmbientLight(pbrInfo);
      color += calculateFinalColor(pbrInfo, lighting.ambientColor * pbr_ambientVisibility);

      for(int i = 0; i < lighting.directionalLightCount; i++) {
        if (i < lighting.directionalLightCount) {
          PBRInfo_setDirectionalLight(pbrInfo, -lighting_getDirectionalLight(i).direction);
          color += calculateFinalColor(pbrInfo, lighting_getDirectionalLight(i).color * (i == 0 ? clamp(directionalVisibility, 0.0, 1.0) : 1.0));
        }
      }

      for(int i = 0; i < lighting.pointLightCount; i++) {
        if (i < lighting.pointLightCount) {
          PBRInfo_setPointLight(pbrInfo, lighting_getPointLight(i));
          float attenuation = getPointLightAttenuation(lighting_getPointLight(i), distance(lighting_getPointLight(i).position, pbr_vPosition));
          color += calculateFinalColor(pbrInfo, lighting_getPointLight(i).color * (i < 4 ? clamp(pointVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation);
        }
      }

      for(int i = 0; i < lighting.spotLightCount; i++) {
        if (i < lighting.spotLightCount) {
          PBRInfo_setSpotLight(pbrInfo, lighting_getSpotLight(i));
          float attenuation = getSpotLightAttenuation(lighting_getSpotLight(i), pbr_vPosition);
          color += calculateFinalColor(pbrInfo, lighting_getSpotLight(i).color * (i < 4 ? clamp(spotVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation);
        }
      }
      for (int areaIndex = 0; areaIndex < areaLighting_getLightCount(); areaIndex++) {
#ifdef USE_AREA_LIGHT_LTC
        color += areaLTC_evaluate(areaIndex, pbr_vPosition, pbrInfo.n, pbrInfo.v, pbrInfo.perceptualRoughness, pbrInfo.diffuseColor, pbrInfo.reflectance0, pbrInfo.reflectance90);
#else
        for (int sampleIndex = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          PointLight sampleLight = areaLighting_getSample(areaIndex, sampleIndex, pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(pbrInfo, sampleLight);
            color += calculateFinalColor(pbrInfo, sampleLight.color);
          }
        }
#endif
      }
#endif

vec3 indirectBaseColor = color;
#ifdef USE_IBL
      if (pbrMaterial.IBLenabled) {
        color += getIBLContribution(pbrInfo, n, reflection, shadingToEnvironment);
      }
#endif

      // The pinned KHR_lightmap draft explicitly defines c_diff = (1 - metallic) * baseColor.
      color += baseColor.rgb * (1.0 - metallic) * lightmapIrradiance / M_PI;
      color = indirectBaseColor + (color - indirectBaseColor) * pbr_ambientVisibility;

#ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled) {
        float ao = texture(pbr_occlusionSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
#endif

      vec3 emissive = pbrMaterial.emissiveFactor;
#ifdef HAS_EMISSIVEMAP
      if (pbrMaterial.emissiveMapEnabled) {
        emissive *= SRGBtoLINEAR(texture(pbr_emissiveSampler, emissiveUV)).rgb;
      }
#endif
      color += emissive * pbrMaterial.emissiveStrength;

#ifdef PBR_DEBUG
      color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
      color = mix(color, vec3(metallic), pbrMaterial.scaleDiffBaseMR.z);
      color = mix(color, vec3(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
#endif

      return vec4(applySceneColorManagement(color), baseColor.a);
    }

    float specularIntensity = pbrMaterial.specularIntensityFactor;
#ifdef HAS_SPECULARINTENSITYMAP
    if (pbrMaterial.specularIntensityMapEnabled) {
      specularIntensity *= texture(pbr_specularIntensitySampler, specularIntensityUV).a;
    }
#endif

    vec3 specularFactor = pbrMaterial.specularColorFactor;
#ifdef HAS_SPECULARCOLORMAP
    if (pbrMaterial.specularColorMapEnabled) {
      specularFactor *= SRGBtoLINEAR(texture(pbr_specularColorSampler, specularColorUV)).rgb;
    }
#endif

    transmission = pbrMaterial.transmissionFactor;
#ifdef HAS_TRANSMISSIONMAP
    if (pbrMaterial.transmissionMapEnabled) {
      transmission *= texture(pbr_transmissionSampler, transmissionUV).r;
    }
#endif
    transmission = clamp(transmission * (1.0 - metallic), 0.0, 1.0);
    float thickness = max(pbrMaterial.thicknessFactor, 0.0);
#ifdef HAS_THICKNESSMAP
    thickness *= texture(pbr_thicknessSampler, thicknessUV).g;
#endif

    float diffuseTransmission = clamp(pbrMaterial.diffuseTransmissionFactor, 0.0, 1.0);
#ifdef HAS_DIFFUSETRANSMISSIONMAP
    if (pbrMaterial.diffuseTransmissionMapEnabled) {
      diffuseTransmission *= texture(pbr_diffuseTransmissionSampler, diffuseTransmissionUV).a;
    }
#endif
    diffuseTransmission *= (1.0 - metallic) * (1.0 - transmission);
    vec3 diffuseTransmissionColor = pbrMaterial.diffuseTransmissionColorFactor;
#ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
    if (pbrMaterial.diffuseTransmissionColorMapEnabled) {
      diffuseTransmissionColor *= SRGBtoLINEAR(
        texture(pbr_diffuseTransmissionColorSampler, diffuseTransmissionColorUV)
      ).rgb;
    }
#endif
    vec3 multiscatterColor = pbrMaterial.multiscatterColorFactor;
#ifdef HAS_MULTISCATTERCOLORMAP
    if (pbrMaterial.multiscatterColorMapEnabled) {
      multiscatterColor *= SRGBtoLINEAR(
        texture(pbr_multiscatterColorSampler, multiscatterColorUV)
      ).rgb;
    }
#endif

    float originalTransmission = transmission;
    float scatterReflection = 0.0;
#ifdef HAS_MATERIAL_SCATTER
    // The draft permits the two-hemisphere approximation for volumes. Keep the
    // sampled thickness for attenuation of the scattered and refracted light.
    float strength = clamp(pbrMaterial.scatterStrengthFactor, 0.0, 1.0);
#ifdef HAS_DIFFUSETRANSMISSIONMAP
    if (pbrMaterial.diffuseTransmissionMapEnabled) {
      strength *= texture(pbr_diffuseTransmissionSampler, diffuseTransmissionUV).a;
    }
#endif
    float anisotropy = pbrMaterial.scatterAnisotropy;
    scatterReflection = originalTransmission * strength * (1.0 - anisotropy) * 0.5;
    diffuseTransmission = originalTransmission * strength * (1.0 + anisotropy) * 0.5;
    diffuseTransmissionColor = multiscatterColor;
    transmission *= 1.0 - strength;
#endif

    float clearcoatFactor = pbrMaterial.clearcoatFactor;
    float clearcoatRoughness = pbrMaterial.clearcoatRoughnessFactor;
#ifdef HAS_CLEARCOATMAP
    if (pbrMaterial.clearcoatMapEnabled) {
      clearcoatFactor *= texture(pbr_clearcoatSampler, clearcoatUV).r;
    }
#endif
#ifdef HAS_CLEARCOATROUGHNESSMAP
    if (pbrMaterial.clearcoatRoughnessMapEnabled) {
      clearcoatRoughness *= texture(pbr_clearcoatRoughnessSampler, clearcoatRoughnessUV).g;
    }
#endif
    clearcoatFactor = clamp(clearcoatFactor, 0.0, 1.0);
    clearcoatRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
    vec3 clearcoatNormal = getClearcoatNormal(getTBN(clearcoatNormalUV), n, clearcoatNormalUV);
    clearcoatRoughness = widenSpecularRoughness(clearcoatRoughness, clearcoatNormal);

    vec3 sheenColor = pbrMaterial.sheenColorFactor;
    float sheenRoughness = pbrMaterial.sheenRoughnessFactor;
#ifdef HAS_SHEENCOLORMAP
    if (pbrMaterial.sheenColorMapEnabled) {
      sheenColor *= SRGBtoLINEAR(texture(pbr_sheenColorSampler, sheenColorUV)).rgb;
    }
#endif
#ifdef HAS_SHEENROUGHNESSMAP
    if (pbrMaterial.sheenRoughnessMapEnabled) {
      sheenRoughness *= texture(pbr_sheenRoughnessSampler, sheenRoughnessUV).a;
    }
#endif
    sheenRoughness = clamp(sheenRoughness, c_MinRoughness, 1.0);

    float iridescence = pbrMaterial.iridescenceFactor;
#ifdef HAS_IRIDESCENCEMAP
    if (pbrMaterial.iridescenceMapEnabled) {
      iridescence *= texture(pbr_iridescenceSampler, iridescenceUV).r;
    }
#endif
    iridescence = clamp(iridescence, 0.0, 1.0);
    float iridescenceThickness = pbrMaterial.iridescenceThicknessRange.y;
#ifdef HAS_IRIDESCENCETHICKNESSMAP
    iridescenceThickness = mix(
      pbrMaterial.iridescenceThicknessRange.x,
      pbrMaterial.iridescenceThicknessRange.y,
      texture(pbr_iridescenceThicknessSampler, iridescenceThicknessUV).g
    );
#endif

    float anisotropyStrength = clamp(pbrMaterial.anisotropyStrength, 0.0, 1.0);
    vec2 anisotropyDirection = normalizeDirection(pbrMaterial.anisotropyDirection);
#ifdef HAS_ANISOTROPYMAP
    if (pbrMaterial.anisotropyMapEnabled) {
      vec3 anisotropySample = texture(pbr_anisotropySampler, anisotropyUV).rgb;
      anisotropyStrength *= anisotropySample.b;
      vec2 mappedDirection = anisotropySample.rg * 2.0 - 1.0;
      if (length(mappedDirection) > 0.0001) {
        anisotropyDirection = normalize(mappedDirection);
      }
    }
#endif
    anisotropyDirection = rotateDirection(anisotropyDirection, pbrMaterial.anisotropyRotation);
    vec3 anisotropyTangent = normalize(tbn[0] * anisotropyDirection.x + tbn[1] * anisotropyDirection.y);
    if (length(anisotropyTangent) < 0.0001) {
      anisotropyTangent = normalize(tbn[0]);
    }
    // Roughness is authored as perceptual roughness; as is convention,
    // convert to material roughness by squaring the perceptual roughness [2].
    float alphaRoughness = perceptualRoughness * perceptualRoughness;

    float dielectricF0 = getDielectricF0(pbrMaterial.ior);
    vec3 dielectricSpecularF0 = min(
      vec3(dielectricF0) * specularFactor * specularIntensity,
      vec3(1.0)
    );
    dielectricSpecularF0 = getIridescenceTint(
      iridescence,
      iridescenceThickness,
      NdotV,
      dielectricSpecularF0
    );
    vec3 diffuseColor = baseColor.rgb * (vec3(1.0) - dielectricSpecularF0);
    diffuseColor *= (1.0 - metallic) * (1.0 - transmission) * (1.0 - diffuseTransmission);
#ifdef HAS_MATERIAL_SCATTER
    diffuseColor = (baseColor.rgb * (1.0 - metallic) * (1.0 - originalTransmission) +
      multiscatterColor * scatterReflection) * (vec3(1.0) - dielectricSpecularF0);
#endif
    vec3 metallicReflectance = getIridescenceTint(iridescence, iridescenceThickness, NdotV, baseColor.rgb);
    vec3 specularColor = mix(dielectricSpecularF0, metallicReflectance, metallic);

    float clearcoatViewFresnel = dielectricSchlick(
      0.04,
      clamp(abs(dot(clearcoatNormal, v)), 0.0, 1.0)
    );
    float sheenDirectionalAlbedo = maxComponent(sheenColor) *
      (0.157 + 0.343 * (1.0 - NdotV)) * (1.0 - sheenRoughness * 0.5);
    float baseLayerEnergy = (1.0 - clearcoatFactor * clearcoatViewFresnel) *
      (1.0 - clamp(sheenDirectionalAlbedo, 0.0, 1.0));
    diffuseColor *= baseLayerEnergy;
    specularColor *= baseLayerEnergy;

    // Compute reflectance.
    float reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);

    // For typical incident reflectance range (between 4% to 100%) set the grazing
    // reflectance to 100% for typical fresnel effect.
    // For very low reflectance range on highly diffuse objects (below 4%),
    // incrementally reduce grazing reflecance to 0%.
    float reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
    vec3 specularEnvironmentR0 = specularColor.rgb;
    vec3 specularEnvironmentR90 = vec3(1.0, 1.0, 1.0) * reflectance90;
    vec3 reflection = -normalize(reflect(v, n));

    PBRInfo pbrInfo = PBRInfo(
      0.0, // NdotL
      NdotV,
      0.0, // NdotH
      0.0, // LdotH
      0.0, // VdotH
      perceptualRoughness,
      metallic,
      specularEnvironmentR0,
      specularEnvironmentR90,
      alphaRoughness,
      diffuseColor,
      specularColor,
      n,
      v,
      n,
      n
    );


#ifdef USE_LIGHTS
    // Apply ambient light
    PBRInfo_setAmbientLight(pbrInfo);
    // A uniform ambient light has no half-vector for a directional anisotropic highlight.
    color += calculateMaterialLightColor(
      pbrInfo,
      lighting.ambientColor * pbr_ambientVisibility,
      clearcoatNormal,
      clearcoatFactor,
      clearcoatRoughness,
      sheenColor,
      sheenRoughness,
      anisotropyTangent,
      0.0
    );

    // Apply directional light
    for(int i = 0; i < lighting.directionalLightCount; i++) {
      if (i < lighting.directionalLightCount) {
        PBRInfo_setDirectionalLight(pbrInfo, -lighting_getDirectionalLight(i).direction);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getDirectionalLight(i).color * (i == 0 ? clamp(directionalVisibility, 0.0, 1.0) : 1.0),
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getDirectionalLight(i).color * (i == 0 ? clamp(directionalVisibility, 0.0, 1.0) : 1.0),
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    // Apply point light
    for(int i = 0; i < lighting.pointLightCount; i++) {
      if (i < lighting.pointLightCount) {
        PBRInfo_setPointLight(pbrInfo, lighting_getPointLight(i));
        float attenuation = getPointLightAttenuation(lighting_getPointLight(i), distance(lighting_getPointLight(i).position, pbr_vPosition));
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getPointLight(i).color * (i < 4 ? clamp(pointVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getPointLight(i).color * (i < 4 ? clamp(pointVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    for(int i = 0; i < lighting.spotLightCount; i++) {
      if (i < lighting.spotLightCount) {
        PBRInfo_setSpotLight(pbrInfo, lighting_getSpotLight(i));
        float attenuation = getSpotLightAttenuation(lighting_getSpotLight(i), pbr_vPosition);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getSpotLight(i).color * (i < 4 ? clamp(spotVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getSpotLight(i).color * (i < 4 ? clamp(spotVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }
      for (int areaIndex = 0; areaIndex < areaLighting_getLightCount(); areaIndex++) {
#ifdef USE_AREA_LIGHT_LTC
        // Unsupported fits retain numerical integration rather than silently dropping material lobes.
        if (anisotropyStrength <= 0.0001 && dot(sheenColor, sheenColor) <= 0.000001 && diffuseTransmission <= 0.0001) {
        color += areaLTC_evaluate(areaIndex, pbr_vPosition, pbrInfo.n, pbrInfo.v, pbrInfo.perceptualRoughness, pbrInfo.diffuseColor, pbrInfo.reflectance0, pbrInfo.reflectance90);
        color += clearcoatFactor * areaLTC_specular(areaLighting_getLight(areaIndex), pbr_vPosition, clearcoatNormal, pbrInfo.v, clearcoatRoughness, vec3(0.04), vec3(1.0));
        } else {
        for (int sampleIndex = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          PointLight sampleLight = areaLighting_getSample(areaIndex, sampleIndex, pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(pbrInfo, sampleLight);
            color += calculateMaterialLightColor(pbrInfo, sampleLight.color, clearcoatNormal,
              clearcoatFactor, clearcoatRoughness, sheenColor, sheenRoughness, anisotropyTangent, anisotropyStrength);
            color += calculateDiffuseTransmissionLight(pbrInfo, sampleLight.color,
              diffuseTransmissionColor, diffuseTransmission, multiscatterColor, thickness);
          }
        }

        }
#else
        for (int sampleIndex = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          PointLight sampleLight = areaLighting_getSample(areaIndex, sampleIndex, pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(pbrInfo, sampleLight);
            color += calculateMaterialLightColor(pbrInfo, sampleLight.color, clearcoatNormal,
              clearcoatFactor, clearcoatRoughness, sheenColor, sheenRoughness, anisotropyTangent, anisotropyStrength);
            color += calculateDiffuseTransmissionLight(pbrInfo, sampleLight.color,
              diffuseTransmissionColor, diffuseTransmission, multiscatterColor, thickness);
          }
        }

#endif
      }
#endif

    vec3 indirectBaseColor = color;
    // Calculate lighting contribution from image based lighting source (IBL)
#ifdef USE_IBL
    if (pbrMaterial.IBLenabled) {
      color += getIBLContribution(
        pbrInfo,
        n,
        getAnisotropicReflection(pbrInfo, anisotropyTangent, anisotropyStrength),
        shadingToEnvironment
      );
      color += calculateClearcoatIBLContribution(
        pbrInfo,
        clearcoatNormal,
        -normalize(reflect(v, clearcoatNormal)),
        clearcoatFactor,
        clearcoatRoughness,
        shadingToEnvironment
      );
      color += calculateDiffuseTransmissionIBL(
        pbrInfo,
        diffuseTransmissionColor,
        diffuseTransmission,
        multiscatterColor,
        thickness,
        shadingToEnvironment
      );
      color += sheenColor * pbrMaterial.scaleIBLAmbient.x * (1.0 - sheenRoughness) * 0.25;
    }
#endif

#ifdef HAS_MATERIAL_SCATTER
    color += (baseColor.rgb * (1.0 - metallic) * (1.0 - originalTransmission) +
      multiscatterColor * scatterReflection) * baseLayerEnergy * lightmapIrradiance / M_PI;
#else
    color += baseColor.rgb * (1.0 - metallic) * (1.0 - transmission) *
      (1.0 - diffuseTransmission) * baseLayerEnergy * lightmapIrradiance / M_PI;
#endif

    color = indirectBaseColor + (color - indirectBaseColor) * pbr_ambientVisibility;

 // Apply optional PBR terms for additional (optional) shading
#ifdef HAS_OCCLUSIONMAP
    if (pbrMaterial.occlusionMapEnabled) {
      float ao = texture(pbr_occlusionSampler, occlusionUV).r;
      color = mix(color, color * ao, pbrMaterial.occlusionStrength);
    }
#endif

    vec3 emissive = pbrMaterial.emissiveFactor;
#ifdef HAS_EMISSIVEMAP
    if (pbrMaterial.emissiveMapEnabled) {
      emissive *= SRGBtoLINEAR(texture(pbr_emissiveSampler, emissiveUV)).rgb;
    }
#endif
    color += emissive * pbrMaterial.emissiveStrength;

    if (transmission > 0.0) {
#ifdef USE_TRANSMISSION_FRAMEBUFFER
      float dielectricFresnel = getDielectricF0(pbrMaterial.ior);
      float transmissionFresnel = dielectricFresnel +
        (1.0 - dielectricFresnel) * pow(1.0 - NdotV, 5.0);
      vec3 transmittedColor = getTransmittedSceneColor(
        pbr_vPosition,
        n,
        v,
        thickness,
        perceptualRoughness
      );
      color += transmittedColor * getVolumeAttenuation(thickness) *
        transmission * (1.0 - transmissionFresnel);
#else
      color = mix(color, color * getVolumeAttenuation(thickness), transmission);
#endif
    }

    // This section uses mix to override final color for reference app visualization
    // of various parameters in the lighting equation.
#ifdef PBR_DEBUG
    // TODO: Figure out how to debug multiple lights

    // color = mix(color, F, pbr_scaleFGDSpec.x);
    // color = mix(color, vec3(G), pbr_scaleFGDSpec.y);
    // color = mix(color, vec3(D), pbr_scaleFGDSpec.z);
    // color = mix(color, specContrib, pbr_scaleFGDSpec.w);

    // color = mix(color, diffuseContrib, pbr_scaleDiffBaseMR.x);
    color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
    color = mix(color, vec3(metallic), pbrMaterial.scaleDiffBaseMR.z);
    color = mix(color, vec3(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
#endif

  }

#ifdef USE_TRANSMISSION_FRAMEBUFFER
  float alpha = clamp(baseColor.a, 0.0, 1.0);
#else
  float alpha = clamp(baseColor.a * (1.0 - transmission), 0.0, 1.0);
#endif
  return vec4(applySceneColorManagement(color), alpha);
}

// Depth-only passes use the same base-color alpha, vertex color and UV transform.
void pbr_discardMaskedFragment(vec4 vertexColor) {
#ifdef ALPHA_CUTOFF
  pbr_applyAlphaCutoff(pbrMaterial.baseColorFactor.a * vertexColor.a * pbr_sampleBaseColorMap().a);
#endif
}

/**
 * Evaluates PBR using the caller's view and environment coordinates.
 * @param vertexColor - Linear vertex color multiplied into the base color.
 * @param viewDirection - Direction from the surface toward the eye, in shading space.
 * @param shadingToEnvironment - Rotation from shading space to the cubemap's +Y-up space.
 */
vec4 pbr_filterColorWithView(vec4 vertexColor, vec3 viewDirection, mat3 shadingToEnvironment) {
  return pbr_filterColorWithViewAndShadows(vertexColor, viewDirection, shadingToEnvironment, 1.0, vec4(1.0), vec4(1.0));
}

/** Derives a perspective view direction from the camera position and uses the identity environment basis. */
vec4 pbr_filterColorWithCameraAndShadows(vec4 vertexColor, vec3 cameraPosition, float directionalVisibility, vec4 pointVisibility, vec4 spotVisibility) {
  return pbr_filterColorWithViewAndShadows(
    vertexColor, cameraPosition - pbr_vPosition,
    mat3(1.0), directionalVisibility, pointVisibility, spotVisibility
  );
}

vec4 pbr_filterColorWithCamera(vec4 vertexColor, vec3 cameraPosition) {
  return pbr_filterColorWithCameraAndShadows(vertexColor, cameraPosition, 1.0, vec4(1.0), vec4(1.0));
}

#ifndef PBR_USE_EXPLICIT_SURFACE
vec4 pbr_filterColorWithShadows(vec4 vertexColor, float directionalVisibility, vec4 pointVisibility, vec4 spotVisibility) {
  return pbr_filterColorWithCameraAndShadows(vertexColor, pbrProjection.camera, directionalVisibility, pointVisibility, spotVisibility);
}

vec4 pbr_filterColorWithSpotShadows(vec4 vertexColor, vec4 spotVisibility) {
  return pbr_filterColorWithShadows(vertexColor, 1.0, vec4(1.0), spotVisibility);
}

vec4 pbr_filterColor(vec4 vertexColor) {
  return pbr_filterColorWithSpotShadows(vertexColor, vec4(1.0));
}
#endif
`,Hw=`#ifdef DOUBLE_SIDED
var<private> pbr_frontFacing: bool = true;
#endif

// Initialize double-sided lighting from the fragment entry point's facing builtin.
fn pbr_setFrontFacing(frontFacing: bool) {
#ifdef DOUBLE_SIDED
  pbr_frontFacing = frontFacing;
#endif
}

struct PBRFragmentInputs {
  pbr_vPosition: vec3f,
  pbr_vUV0: vec2f,
  pbr_vUV1: vec2f,
  pbr_vTBN: mat3x3f,
  pbr_vNormal: vec3f
};

var<private> fragmentInputs: PBRFragmentInputs;

// The caller supplies surface data in the same coordinate space as lighting and camera.
fn pbr_setSurfaceInputs(position: vec3f, normal: vec3f, tangentFrame: mat3x3f, uv0: vec2f, uv1: vec2f) {
  fragmentInputs.pbr_vPosition = position;
  fragmentInputs.pbr_vNormal = normal;
  fragmentInputs.pbr_vTBN = tangentFrame;
  fragmentInputs.pbr_vUV0 = uv0;
  fragmentInputs.pbr_vUV1 = uv1;
}

#ifndef PBR_USE_EXPLICIT_SURFACE
fn pbr_setPositionNormalTangentUV(
  position: vec4f,
  normal: vec4f,
  tangent: vec4f,
  uv0: vec2f,
  uv1: vec2f
) {
  let transformedPosition = pbrProjection.modelMatrix * position;
  var transformedNormal = vec3f(0.0, 0.0, 1.0);
  var tangentFrame = mat3x3f(
    vec3f(1.0, 0.0, 0.0),
    vec3f(0.0, 1.0, 0.0),
    vec3f(0.0, 0.0, 1.0)
  );
#ifdef HAS_NORMALS
  transformedNormal = normalize((pbrProjection.normalMatrix * vec4f(normal.xyz, 0.0)).xyz);
#ifdef HAS_TANGENTS
  let transformedTangent = normalize((pbrProjection.modelMatrix * vec4f(tangent.xyz, 0.0)).xyz);
  let bitangent = cross(transformedNormal, transformedTangent) * tangent.w;
  tangentFrame = mat3x3f(transformedTangent, bitangent, transformedNormal);
#endif
#endif
  var resolvedUV0 = vec2f(0.0);
#ifdef HAS_UV
  resolvedUV0 = uv0;
#endif
  pbr_setSurfaceInputs(transformedPosition.xyz / transformedPosition.w, transformedNormal, tangentFrame, resolvedUV0, uv1);
}
#endif

struct pbrMaterialUniforms {
  // Material is unlit
  unlit: u32,

  // Base color map
  baseColorMapEnabled: u32,
  baseColorFactor: vec4f,

  normalMapEnabled : u32,
  normalScale: f32,  // #ifdef HAS_NORMALMAP

  emissiveMapEnabled: u32,
  emissiveFactor: vec3f, // #ifdef HAS_EMISSIVEMAP

  metallicRoughnessValues: vec2f,
  metallicRoughnessMapEnabled: u32,

  occlusionMapEnabled: i32,
  occlusionStrength: f32, // #ifdef HAS_OCCLUSIONMAP
  
  alphaCutoffEnabled: i32,
  alphaCutoff: f32, // #ifdef ALPHA_CUTOFF
  alphaBlendEnabled: i32,

  specularColorFactor: vec3f,
  specularIntensityFactor: f32,
  specularColorMapEnabled: i32,
  specularIntensityMapEnabled: i32,

  ior: f32,

  transmissionFactor: f32,
  transmissionMapEnabled: i32,

  thicknessFactor: f32,
  attenuationDistance: f32,
  attenuationColor: vec3f,

  clearcoatFactor: f32,
  clearcoatRoughnessFactor: f32,
  clearcoatMapEnabled: i32,
  clearcoatRoughnessMapEnabled: i32,

  sheenColorFactor: vec3f,
  sheenRoughnessFactor: f32,
  sheenColorMapEnabled: i32,
  sheenRoughnessMapEnabled: i32,

  iridescenceFactor: f32,
  iridescenceIor: f32,
  iridescenceThicknessRange: vec2f,
  iridescenceMapEnabled: i32,

  anisotropyStrength: f32,
  anisotropyRotation: f32,
  anisotropyDirection: vec2f,
  anisotropyMapEnabled: i32,

  emissiveStrength: f32,
  dispersion: f32,
  
  // IBL
  IBLenabled: i32,
  scaleIBLAmbient: vec2f, // #ifdef USE_IBL
  
  // debugging flags used for shader output of intermediate PBR variables
  // #ifdef PBR_DEBUG
  scaleDiffBaseMR: vec4f,
  scaleFGDSpec: vec4f,
  // #endif

  baseColorUVSet: i32,
  baseColorUVTransform: mat3x3f,
  metallicRoughnessUVSet: i32,
  metallicRoughnessUVTransform: mat3x3f,
  normalUVSet: i32,
  normalUVTransform: mat3x3f,
  occlusionUVSet: i32,
  occlusionUVTransform: mat3x3f,
  emissiveUVSet: i32,
  emissiveUVTransform: mat3x3f,
  specularColorUVSet: i32,
  specularColorUVTransform: mat3x3f,
  specularIntensityUVSet: i32,
  specularIntensityUVTransform: mat3x3f,
  transmissionUVSet: i32,
  transmissionUVTransform: mat3x3f,
  thicknessUVSet: i32,
  thicknessUVTransform: mat3x3f,
  clearcoatUVSet: i32,
  clearcoatUVTransform: mat3x3f,
  clearcoatRoughnessUVSet: i32,
  clearcoatRoughnessUVTransform: mat3x3f,
  clearcoatNormalUVSet: i32,
  clearcoatNormalUVTransform: mat3x3f,
  sheenColorUVSet: i32,
  sheenColorUVTransform: mat3x3f,
  sheenRoughnessUVSet: i32,
  sheenRoughnessUVTransform: mat3x3f,
  iridescenceUVSet: i32,
  iridescenceUVTransform: mat3x3f,
  iridescenceThicknessUVSet: i32,
  iridescenceThicknessUVTransform: mat3x3f,
  anisotropyUVSet: i32,
  anisotropyUVTransform: mat3x3f,

  bumpFactor: f32,
  bumpMapEnabled: i32,
  diffuseTransmissionFactor: f32,
  diffuseTransmissionMapEnabled: i32,
  diffuseTransmissionColorFactor: vec3f,
  diffuseTransmissionColorMapEnabled: i32,
  multiscatterColorFactor: vec3f,
  multiscatterColorMapEnabled: i32,
  scatterAnisotropy: f32,

  bumpUVSet: i32,
  bumpUVTransform: mat3x3f,
  diffuseTransmissionUVSet: i32,
  diffuseTransmissionUVTransform: mat3x3f,
  diffuseTransmissionColorUVSet: i32,
  diffuseTransmissionColorUVTransform: mat3x3f,
  multiscatterColorUVSet: i32,
  multiscatterColorUVTransform: mat3x3f,
  lightmapMapEnabled: u32,
  lightmapIntensity: f32,
  lightmapUVSet: i32,
  lightmapUVTransform: mat3x3f,
  scatterStrengthFactor: f32,
}

@group(3) @binding(auto) var<uniform> pbrMaterial : pbrMaterialUniforms;

// Samplers
#ifdef HAS_BASECOLORMAP
@group(3) @binding(auto) var pbr_baseColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_baseColorSamplerSampler: sampler;
#endif
#ifdef HAS_NORMALMAP
@group(3) @binding(auto) var pbr_normalSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_normalSamplerSampler: sampler;
#endif
#ifdef HAS_EMISSIVEMAP
@group(3) @binding(auto) var pbr_emissiveSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_emissiveSamplerSampler: sampler;
#endif
#ifdef HAS_LIGHTMAP
@group(3) @binding(auto) var pbr_lightmapSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_lightmapSamplerSampler: sampler;
#endif
#ifdef HAS_METALROUGHNESSMAP
@group(3) @binding(auto) var pbr_metallicRoughnessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_metallicRoughnessSamplerSampler: sampler;
#endif
#ifdef HAS_OCCLUSIONMAP
@group(3) @binding(auto) var pbr_occlusionSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_occlusionSamplerSampler: sampler;
#endif
#ifdef HAS_SPECULARCOLORMAP
@group(3) @binding(auto) var pbr_specularColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_specularColorSamplerSampler: sampler;
#endif
#ifdef HAS_SPECULARINTENSITYMAP
@group(3) @binding(auto) var pbr_specularIntensitySampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_specularIntensitySamplerSampler: sampler;
#endif
#ifdef HAS_TRANSMISSIONMAP
@group(3) @binding(auto) var pbr_transmissionSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_transmissionSamplerSampler: sampler;
#endif
#ifdef HAS_THICKNESSMAP
@group(3) @binding(auto) var pbr_thicknessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_thicknessSamplerSampler: sampler;
#endif
#ifdef HAS_CLEARCOATMAP
@group(3) @binding(auto) var pbr_clearcoatSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_clearcoatSamplerSampler: sampler;
#endif
#ifdef HAS_CLEARCOATROUGHNESSMAP
@group(3) @binding(auto) var pbr_clearcoatRoughnessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_clearcoatRoughnessSamplerSampler: sampler;
#endif
#ifdef HAS_CLEARCOATNORMALMAP
@group(3) @binding(auto) var pbr_clearcoatNormalSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_clearcoatNormalSamplerSampler: sampler;
#endif
#ifdef HAS_SHEENCOLORMAP
@group(3) @binding(auto) var pbr_sheenColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_sheenColorSamplerSampler: sampler;
#endif
#ifdef HAS_SHEENROUGHNESSMAP
@group(3) @binding(auto) var pbr_sheenRoughnessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_sheenRoughnessSamplerSampler: sampler;
#endif
#ifdef HAS_IRIDESCENCEMAP
@group(3) @binding(auto) var pbr_iridescenceSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_iridescenceSamplerSampler: sampler;
#endif
#ifdef HAS_IRIDESCENCETHICKNESSMAP
@group(3) @binding(auto) var pbr_iridescenceThicknessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_iridescenceThicknessSamplerSampler: sampler;
#endif
#ifdef HAS_ANISOTROPYMAP
@group(3) @binding(auto) var pbr_anisotropySampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_anisotropySamplerSampler: sampler;
#endif
#ifdef HAS_BUMPMAP
@group(3) @binding(auto) var pbr_bumpSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_bumpSamplerSampler: sampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONMAP
@group(3) @binding(auto) var pbr_diffuseTransmissionSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_diffuseTransmissionSamplerSampler: sampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
@group(3) @binding(auto) var pbr_diffuseTransmissionColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_diffuseTransmissionColorSamplerSampler: sampler;
#endif
#ifdef HAS_MULTISCATTERCOLORMAP
@group(3) @binding(auto) var pbr_multiscatterColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_multiscatterColorSamplerSampler: sampler;
#endif
// Encapsulate the various inputs used by the various functions in the shading equation
// We store values in this struct to simplify the integration of alternative implementations
// of the shading terms, outlined in the Readme.MD Appendix.
struct PBRInfo {
  NdotL: f32,                  // cos angle between normal and light direction
  NdotV: f32,                  // cos angle between normal and view direction
  NdotH: f32,                  // cos angle between normal and half vector
  LdotH: f32,                  // cos angle between light direction and half vector
  VdotH: f32,                  // cos angle between view direction and half vector
  perceptualRoughness: f32,    // roughness value, as authored by the model creator (input to shader)
  metalness: f32,              // metallic value at the surface
  reflectance0: vec3f,            // full reflectance color (normal incidence angle)
  reflectance90: vec3f,           // reflectance color at grazing angle
  alphaRoughness: f32,         // roughness mapped to a more linear change in the roughness (proposed by [2])
  diffuseColor: vec3f,            // color contribution from diffuse lighting
  specularColor: vec3f,           // color contribution from specular lighting
  n: vec3f,                       // normal at surface point
  v: vec3f,                       // vector from surface point to camera
  l: vec3f,                       // direction from the surface toward the current light
  h: vec3f                        // half vector between the current light and camera
};

const M_PI = 3.141592653589793;
const c_MinRoughness = 0.04;

// Widen sub-pixel specular lobes using the screen-space normal footprint.
// This is geometric specular antialiasing: the normal variance is converted
// into an additional squared perceptual roughness before evaluating BRDFs.
fn widenSpecularRoughness(perceptualRoughness: f32, normal: vec3f) -> f32 {
  let normalDerivativeX = dpdx(normal);
  let normalDerivativeY = dpdy(normal);
  let normalVariance =
    dot(normalDerivativeX, normalDerivativeX) +
    dot(normalDerivativeY, normalDerivativeY);
  let kernelRoughnessSquared = min(2.0 * normalVariance, 1.0);
  return clamp(
    sqrt(perceptualRoughness * perceptualRoughness + kernelRoughnessSquared),
    c_MinRoughness,
    1.0
  );
}

fn SRGBtoLINEAR(srgbIn: vec4f ) -> vec4f
{
  var linOut: vec3f = srgbIn.xyz;
#ifdef MANUAL_SRGB
  let bLess: vec3f = step(vec3f(0.04045), srgbIn.xyz);
  linOut = mix(
    srgbIn.xyz / vec3f(12.92),
    pow((srgbIn.xyz + vec3f(0.055)) / vec3f(1.055), vec3f(2.4)),
    bLess
  );
#ifdef SRGB_FAST_APPROXIMATION
  linOut = pow(srgbIn.xyz, vec3f(2.2));
#endif
#endif
  return vec4f(linOut, srgbIn.w);
}

fn getMaterialUV(uvSet: i32, uvTransform: mat3x3f) -> vec2f
{
  var baseUV = fragmentInputs.pbr_vUV0;
  if (uvSet == 1) {
    baseUV = fragmentInputs.pbr_vUV1;
  }
  return (uvTransform * vec3f(baseUV, 1.0)).xy;
}

// Returns the linear base color texel, or white when the map is not bound or is disabled.
// Every shader that reads the base color map calls this, so they all honor the same flag.
fn pbr_sampleBaseColorMap() -> vec4f
{
#ifdef HAS_BASECOLORMAP
  if (pbrMaterial.baseColorMapEnabled != 0u) {
    let uv = getMaterialUV(pbrMaterial.baseColorUVSet, pbrMaterial.baseColorUVTransform);
    return SRGBtoLINEAR(textureSample(pbr_baseColorSampler, pbr_baseColorSamplerSampler, uv));
  }
#endif
  return vec4f(1.0);
}

// Returns the metallic-roughness texel, or white when the map is not bound or is disabled.
// Roughness is stored in the green channel and metallic in the blue channel.
fn pbr_sampleMetallicRoughnessMap() -> vec4f
{
#ifdef HAS_METALROUGHNESSMAP
  if (pbrMaterial.metallicRoughnessMapEnabled != 0u) {
    let uv = getMaterialUV(
      pbrMaterial.metallicRoughnessUVSet,
      pbrMaterial.metallicRoughnessUVTransform
    );
    return textureSample(pbr_metallicRoughnessSampler, pbr_metallicRoughnessSamplerSampler, uv);
  }
#endif
  return vec4f(1.0);
}

// Build the tangent basis from interpolated attributes or screen-space derivatives.
fn getTBN(uv: vec2f) -> mat3x3f
{
  let pos_dx: vec3f = dpdx(fragmentInputs.pbr_vPosition);
  let pos_dy: vec3f = dpdy(fragmentInputs.pbr_vPosition);
  let tex_dx: vec3f = dpdx(vec3f(uv, 0.0));
  let tex_dy: vec3f = dpdy(vec3f(uv, 0.0));
  let uvDeterminant: f32 = tex_dx.x * tex_dy.y - tex_dy.x * tex_dx.y;
  // Texture coordinates that do not vary across the pixel give no tangent direction, and the
  // division would be 0 / 0. Constant or collapsed UVs and a missing TEXCOORD_0 all do this.
  // Use the screen-space x direction instead, as the Khronos sample renderer does, so the
  // normal stays finite.
  var t: vec3f = pos_dx;
  if (uvDeterminant != 0.0) {
    t = (tex_dy.y * pos_dx - tex_dx.y * pos_dy) / uvDeterminant;
  }

  var ng: vec3f = cross(pos_dy, pos_dx);
#ifdef HAS_NORMALS
  ng = normalize(fragmentInputs.pbr_vNormal);
#endif
  t = t - ng * dot(ng, t);
  // The fallback derivative can be parallel to an authored shading normal. Rounding then leaves a
  // tiny residual instead of zero, so compare it with the derivative it was projected from.
  if (uvDeterminant == 0.0 && dot(t, t) <= 1.0e-6 * dot(pos_dx, pos_dx)) {
    let axis = select(vec3f(0.0, 1.0, 0.0), vec3f(1.0, 0.0, 0.0), abs(ng.x) < 0.5);
    t = cross(ng, axis);
  }
  t = normalize(t);
  var b: vec3f = normalize(cross(ng, t));
  var tbn: mat3x3f = mat3x3f(t, b, ng);
#ifdef HAS_TANGENTS
  tbn = fragmentInputs.pbr_vTBN;
#endif

#ifdef DOUBLE_SIDED
#ifdef HAS_NORMALS
  // Derivative normals already face the viewer; only flip an authored basis.
  if (!pbr_frontFacing) { tbn = mat3x3f(-tbn[0], -tbn[1], -tbn[2]); }
#endif
#endif
  return tbn;
}

// Find the normal for this fragment, pulling either from a predefined normal map
// or from the interpolated mesh normal and tangent attributes.
fn getMappedNormal(
  normalSampler: texture_2d<f32>,
  normalSamplerBinding: sampler,
  tbn: mat3x3f,
  normalScale: f32,
  uv: vec2f
) -> vec3f
{
  let n = textureSample(normalSampler, normalSamplerBinding, uv).rgb;
  return normalize(tbn * ((2.0 * n - 1.0) * vec3f(normalScale, normalScale, 1.0)));
}

fn getNormal(tbn: mat3x3f, uv: vec2f) -> vec3f
{
  // The tbn matrix is linearly interpolated, so we need to re-normalize
  var n: vec3f = normalize(tbn[2].xyz);
#ifdef HAS_NORMALMAP
  if (pbrMaterial.normalMapEnabled != 0u) {
    n = getMappedNormal(
      pbr_normalSampler,
      pbr_normalSamplerSampler,
      tbn,
      pbrMaterial.normalScale,
      uv
    );
  }
#endif

#ifdef HAS_BUMPMAP
  let bumpUV = getMaterialUV(pbrMaterial.bumpUVSet, pbrMaterial.bumpUVTransform);
  let bumpTexelSize = 1.0 / vec2f(textureDimensions(pbr_bumpSampler, 0));
  let bumpHeight = textureSample(pbr_bumpSampler, pbr_bumpSamplerSampler, bumpUV).r;
  let bumpGradient = vec2f(
    textureSample(
      pbr_bumpSampler,
      pbr_bumpSamplerSampler,
      bumpUV + vec2f(bumpTexelSize.x, 0.0)
    ).r - bumpHeight,
    textureSample(
      pbr_bumpSampler,
      pbr_bumpSamplerSampler,
      bumpUV + vec2f(0.0, bumpTexelSize.y)
    ).r - bumpHeight
  );
  n = normalize(n - pbrMaterial.bumpFactor *
    (tbn[0] * bumpGradient.x + tbn[1] * bumpGradient.y));
#endif

  return n;
}

fn getClearcoatNormal(tbn: mat3x3f, baseNormal: vec3f, uv: vec2f) -> vec3f
{
#ifdef HAS_CLEARCOATNORMALMAP
  return getMappedNormal(
    pbr_clearcoatNormalSampler,
    pbr_clearcoatNormalSamplerSampler,
    tbn,
    1.0,
    uv
  );
#else
  return baseNormal;
#endif
}

// Calculation of the lighting contribution from an optional Image Based Light source.
// Precomputed Environment Maps are required uniform inputs and are computed as outlined in [1].
// See our README.md on Environment Maps [3] for additional discussion.
#ifdef USE_IBL
/** Maps a shading-space direction into the cubemap basis, then applies environment yaw. */
fn pbr_getEnvironmentDirection(direction: vec3f, shadingToEnvironment: mat3x3f) -> vec3f {
  let environmentDirection = shadingToEnvironment * direction;
#ifdef USE_SCENE_ENVIRONMENT
  let rotationSine = sin(pbrScene.environmentRotation);
  let rotationCosine = cos(pbrScene.environmentRotation);
  let environmentRotation = mat2x2f(
    vec2f(rotationCosine, rotationSine),
    vec2f(-rotationSine, rotationCosine)
  );
  let rotatedDirection = environmentRotation * environmentDirection.xz;
  return vec3f(rotatedDirection.x, environmentDirection.y, rotatedDirection.y);
#else
  return environmentDirection;
#endif
}

fn getIBLContribution(pbrInfo: PBRInfo, n: vec3f, reflection: vec3f, shadingToEnvironment: mat3x3f) -> vec3f
{
#ifdef USE_SCENE_ENVIRONMENT
  let maximumMipLevel = max(pbrScene.environmentMipCount - 1.0, 0.0);
#else
  let maximumMipLevel = 9.0;
#endif
  let environmentNormal = pbr_getEnvironmentDirection(n, shadingToEnvironment);
  let environmentReflection = pbr_getEnvironmentDirection(reflection, shadingToEnvironment);
  let lod = pbrInfo.perceptualRoughness * maximumMipLevel;
  // retrieve a scale and bias to F0. See [1], Figure 3
  let brdfSample = textureSampleLevel(
    pbr_brdfLUT,
    pbr_brdfLUTSampler,
    vec2f(pbrInfo.NdotV, 1.0 - pbrInfo.perceptualRoughness),
    0.0
  );
  let diffuseSample = textureSampleLevel(
    pbr_diffuseEnvSampler,
    pbr_diffuseEnvSamplerSampler,
    environmentNormal,
    0.0
  );
  var specularSample = textureSampleLevel(
    pbr_specularEnvSampler,
    pbr_specularEnvSamplerSampler,
    environmentReflection,
    0.0
  );
#ifdef USE_TEX_LOD
  specularSample = textureSampleLevel(
    pbr_specularEnvSampler,
    pbr_specularEnvSamplerSampler,
    environmentReflection,
    lod
  );
#endif

#ifdef USE_SCENE_ENVIRONMENT
  let brdf = brdfSample.rgb;
  let diffuseLight = diffuseSample.rgb;
  let specularLight = specularSample.rgb;
#else
  let brdf = SRGBtoLINEAR(brdfSample).rgb;
  let diffuseLight = SRGBtoLINEAR(diffuseSample).rgb;
  let specularLight = SRGBtoLINEAR(specularSample).rgb;
#endif

  let diffuse = diffuseLight * pbrInfo.diffuseColor * pbrMaterial.scaleIBLAmbient.x;
  let specular =
    specularLight * (pbrInfo.specularColor * brdf.x + brdf.y) * pbrMaterial.scaleIBLAmbient.y;

#ifdef USE_SCENE_ENVIRONMENT
  return (diffuse + specular) * max(pbrScene.environmentIntensity, 0.0);
#else
  return diffuse + specular;
#endif
}
#endif

// Basic Lambertian diffuse
// Implementation from Lambert's Photometria https://archive.org/details/lambertsphotome00lambgoog
// See also [1], Equation 1
fn diffuse(pbrInfo: PBRInfo) -> vec3<f32> {
  return pbrInfo.diffuseColor / M_PI;
}

// The following equation models the Fresnel reflectance term of the spec equation (aka F())
// Implementation of fresnel from [4], Equation 15
fn specularReflection(pbrInfo: PBRInfo) -> vec3<f32> {
  return pbrInfo.reflectance0 +
    (pbrInfo.reflectance90 - pbrInfo.reflectance0) *
    pow(clamp(1.0 - pbrInfo.VdotH, 0.0, 1.0), 5.0);
}

// This calculates the specular geometric attenuation (aka G()),
// where rougher material will reflect less light back to the viewer.
// This implementation is based on [1] Equation 4, and we adopt their modifications to
// alphaRoughness as input as originally proposed in [2].
fn geometricOcclusion(pbrInfo: PBRInfo) -> f32 {
  let NdotL: f32 = pbrInfo.NdotL;
  let NdotV: f32 = pbrInfo.NdotV;
  let r: f32 = pbrInfo.alphaRoughness;

  let attenuationL = 2.0 * NdotL / (NdotL + sqrt(r * r + (1.0 - r * r) * (NdotL * NdotL)));
  let attenuationV = 2.0 * NdotV / (NdotV + sqrt(r * r + (1.0 - r * r) * (NdotV * NdotV)));
  return attenuationL * attenuationV;
}

// The following equation(s) model the distribution of microfacet normals across
// the area being drawn (aka D())
// Implementation from "Average Irregularity Representation of a Roughened Surface
// for Ray Reflection" by T. S. Trowbridge, and K. P. Reitz
// Follows the distribution function recommended in the SIGGRAPH 2013 course notes
// from EPIC Games [1], Equation 3.
fn microfacetDistribution(pbrInfo: PBRInfo) -> f32 {
  let roughnessSq = pbrInfo.alphaRoughness * pbrInfo.alphaRoughness;
  let f = (pbrInfo.NdotH * roughnessSq - pbrInfo.NdotH) * pbrInfo.NdotH + 1.0;
  return roughnessSq / (M_PI * f * f);
}

fn maxComponent(value: vec3f) -> f32 {
  return max(max(value.r, value.g), value.b);
}

fn getDielectricF0(ior: f32) -> f32 {
  let clampedIor = max(ior, 1.0);
  let ratio = (clampedIor - 1.0) / (clampedIor + 1.0);
  return ratio * ratio;
}

fn normalizeDirection(direction: vec2f) -> vec2f {
  let directionLength = length(direction);
  if (directionLength > 0.0001) {
    return direction / directionLength;
  }

  return vec2f(1.0, 0.0);
}

fn rotateDirection(direction: vec2f, rotation: f32) -> vec2f {
  let s = sin(rotation);
  let c = cos(rotation);
  return vec2f(direction.x * c - direction.y * s, direction.x * s + direction.y * c);
}

fn encodeLinearSRGB(linearColor: vec3f) -> vec3f {
  let positiveColor = max(linearColor, vec3f(0.0));
  return select(
    positiveColor * 12.92,
    1.055 * pow(positiveColor, vec3f(1.0 / 2.4)) - 0.055,
    positiveColor > vec3f(0.0031308)
  );
}

fn toneMapKhronosPBRNeutral(inputColor: vec3f) -> vec3f {
  let startCompression = 0.76;
  let darkestChannel = min(inputColor.r, min(inputColor.g, inputColor.b));
  let offset = select(
    0.04,
    darkestChannel - 6.25 * darkestChannel * darkestChannel,
    darkestChannel < 0.08
  );
  var color = inputColor - vec3f(offset);
  let peak = maxComponent(color);
  if (peak < startCompression) {
    return color;
  }

  let compressionRange = 1.0 - startCompression;
  let compressedPeak = 1.0 - compressionRange * compressionRange /
    (peak + compressionRange - startCompression);
  color *= compressedPeak / max(peak, 0.0001);
  let desaturation = 1.0 - 1.0 / (0.15 * (peak - compressedPeak) + 1.0);
  return mix(color, vec3f(compressedPeak), desaturation);
}

fn applySceneColorManagement(sceneColor: vec3f) -> vec3f {
#ifdef USE_SCENE_COLOR_MANAGEMENT
  var color = max(sceneColor, vec3f(0.0)) * max(pbrScene.exposure, 0.0);
  if (pbrScene.toneMapMode == 1) {
    color /= vec3f(1.0) + color;
  } else if (pbrScene.toneMapMode == 2) {
    color = toneMapKhronosPBRNeutral(color);
  } else if (pbrScene.toneMapMode == 3) {
    color = clamp(
      (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14),
      vec3f(0.0),
      vec3f(1.0)
    );
  }
  if (pbrScene.outputEncoding == 0) {
    return color;
  }
  return encodeLinearSRGB(color);
#else
  return pow(max(sceneColor, vec3f(0.0)), vec3f(1.0 / 2.2));
#endif
}

fn dielectricSchlick(reflectance: f32, cosine: f32) -> f32 {
  return reflectance + (1.0 - reflectance) * pow(clamp(1.0 - cosine, 0.0, 1.0), 5.0);
}

fn evaluateIridescenceSensitivity(opticalPathDifference: f32, phaseShift: vec3f) -> vec3f {
  let phase = 2.0 * M_PI * opticalPathDifference * 1.0e-9;
  let sensitivity = vec3f(5.4856e-13, 4.4201e-13, 5.2481e-13);
  let position = vec3f(1.6810e6, 1.7953e6, 2.2084e6);
  let variance = vec3f(4.3278e9, 9.3046e9, 6.6121e9);
  var xyz = sensitivity * sqrt(2.0 * M_PI * variance) *
    cos(position * phase + phaseShift) * exp(-phase * phase * variance);
  xyz.x += 9.7470e-14 * sqrt(2.0 * M_PI * 4.5282e9) *
    cos(2.2399e6 * phase + phaseShift.x) * exp(-4.5282e9 * phase * phase);
  xyz /= 1.0685e-7;
  return mat3x3f(
    vec3f(3.2404542, -0.9692660, 0.0556434),
    vec3f(-1.5371385, 1.8760108, -0.2040259),
    vec3f(-0.4985314, 0.0415560, 1.0572252)
  ) * xyz;
}

fn getIridescenceTint(
  iridescence: f32,
  thickness: f32,
  NdotV: f32,
  baseReflectance: vec3f
) -> vec3f {
  if (iridescence <= 0.0 || thickness <= 0.0) {
    return baseReflectance;
  }

  let filmIor = max(pbrMaterial.iridescenceIor, 1.0);
  let sineSquared = (1.0 - NdotV * NdotV) / (filmIor * filmIor);
  let cosineSquared = 1.0 - sineSquared;
  if (cosineSquared <= 0.0) {
    return mix(baseReflectance, vec3f(1.0), iridescence);
  }
  let filmCosine = sqrt(cosineSquared);
  let firstInterfaceReflectance = dielectricSchlick(getDielectricF0(filmIor), NdotV);
  let transmittedEnergy = 1.0 - firstInterfaceReflectance;
  let squareRootReflectance = sqrt(clamp(baseReflectance, vec3f(0.0), vec3f(0.9999)));
  let baseIor = (vec3f(1.0) + squareRootReflectance) /
    (vec3f(1.0) - squareRootReflectance);
  var secondInterfaceF0 = (baseIor - vec3f(filmIor)) / (baseIor + vec3f(filmIor));
  secondInterfaceF0 *= secondInterfaceF0;
  let secondInterfaceReflectance = secondInterfaceF0 +
    (vec3f(1.0) - secondInterfaceF0) * pow(1.0 - filmCosine, 5.0);
  let phaseShift = vec3f(M_PI) + select(
    vec3f(0.0),
    vec3f(M_PI),
    baseIor < vec3f(filmIor)
  );
  let opticalPathDifference = 2.0 * filmIor * thickness * filmCosine;
  let combinedReflectance = clamp(
    firstInterfaceReflectance * secondInterfaceReflectance,
    vec3f(0.00001),
    vec3f(0.9999)
  );
  let recurringAmplitude = sqrt(combinedReflectance);
  let interfaceResponse = transmittedEnergy * transmittedEnergy * secondInterfaceReflectance /
    (vec3f(1.0) - combinedReflectance);
  var reflectedSpectrum = vec3f(firstInterfaceReflectance) + interfaceResponse;
  var harmonicAmplitude = interfaceResponse - vec3f(transmittedEnergy);
  for (var harmonic = 1; harmonic <= 2; harmonic++) {
    harmonicAmplitude *= recurringAmplitude;
    reflectedSpectrum += harmonicAmplitude * 2.0 * evaluateIridescenceSensitivity(
      f32(harmonic) * opticalPathDifference,
      f32(harmonic) * phaseShift
    );
  }
  return mix(baseReflectance, clamp(reflectedSpectrum, vec3f(0.0), vec3f(1.0)), iridescence);
}

fn getVolumeAttenuation(thickness: f32) -> vec3f {
  if (thickness <= 0.0) {
    return vec3f(1.0);
  }

  let attenuationCoefficient =
    -log(max(pbrMaterial.attenuationColor, vec3f(0.0001))) /
    max(pbrMaterial.attenuationDistance, 0.0001);
  return exp(-attenuationCoefficient * thickness);
}

// KHR_materials_volume_scatter is an active draft. This evaluates a local,
// thickness-aware single-scattering approximation rather than random walk.
fn getDiffuseTransmissionAttenuation(
  pbrInfo: PBRInfo,
  multiscatterColor: vec3f,
  thickness: f32
) -> vec3f {
  let volumeAttenuation = getVolumeAttenuation(thickness);
  let scatteringStrength = maxComponent(multiscatterColor);
  if (thickness <= 0.0 || scatteringStrength <= 0.0001) {
    return volumeAttenuation;
  }

  let anisotropy = clamp(pbrMaterial.scatterAnisotropy, -0.95, 0.95);
  let scatteringCosine = clamp(dot(-pbrInfo.v, pbrInfo.l), -1.0, 1.0);
  let phaseDenominator = max(
    1.0 + anisotropy * anisotropy - 2.0 * anisotropy * scatteringCosine,
    0.0001
  );
  let phaseWeight = clamp(
    (1.0 - anisotropy * anisotropy) / pow(phaseDenominator, 1.5),
    0.0,
    4.0
  );
  let scatteringDepth = thickness / max(pbrMaterial.attenuationDistance, 0.0001);
  let scatteringProbability = 1.0 - exp(-scatteringDepth);
  let scatteringColor = clamp(multiscatterColor, vec3f(0.0), vec3f(1.0));
  return mix(
    volumeAttenuation,
    volumeAttenuation * mix(vec3f(1.0), scatteringColor * phaseWeight, scatteringColor),
    scatteringProbability
  );
}

fn calculateDiffuseTransmissionLight(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  diffuseTransmissionColor: vec3f,
  diffuseTransmission: f32,
  multiscatterColor: vec3f,
  thickness: f32
) -> vec3f {
  let oppositeHemisphere = max(dot(-pbrInfo.n, pbrInfo.l), 0.0);
  if (oppositeHemisphere <= 0.0 || diffuseTransmission <= 0.0) {
    return vec3f(0.0);
  }

  let nonReflectedEnergy = vec3f(1.0) - clamp(pbrInfo.reflectance0, vec3f(0.0), vec3f(1.0));
  let attenuatedColor = getDiffuseTransmissionAttenuation(
    pbrInfo,
    multiscatterColor,
    thickness
  );
  return lightColor * diffuseTransmissionColor * nonReflectedEnergy *
    attenuatedColor * (diffuseTransmission * oppositeHemisphere / M_PI);
}

#ifdef USE_IBL
fn calculateDiffuseTransmissionIBL(
  pbrInfo: PBRInfo,
  diffuseTransmissionColor: vec3f,
  diffuseTransmission: f32,
  multiscatterColor: vec3f,
  thickness: f32,
  shadingToEnvironment: mat3x3f
) -> vec3f {
  if (diffuseTransmission <= 0.0) {
    return vec3f(0.0);
  }

  let oppositeNormal = pbr_getEnvironmentDirection(-pbrInfo.n, shadingToEnvironment);
#ifdef USE_SCENE_ENVIRONMENT
  let environmentColor = textureSampleLevel(
    pbr_diffuseEnvSampler,
    pbr_diffuseEnvSamplerSampler,
    oppositeNormal,
    0.0
  ).rgb * max(pbrScene.environmentIntensity, 0.0);
#else
  let environmentColor = SRGBtoLINEAR(
    textureSampleLevel(pbr_diffuseEnvSampler, pbr_diffuseEnvSamplerSampler, oppositeNormal, 0.0)
  ).rgb;
#endif
  let nonReflectedEnergy = vec3f(1.0) - clamp(pbrInfo.reflectance0, vec3f(0.0), vec3f(1.0));
  return environmentColor * diffuseTransmissionColor * nonReflectedEnergy *
    getDiffuseTransmissionAttenuation(pbrInfo, multiscatterColor, thickness) *
    diffuseTransmission * pbrMaterial.scaleIBLAmbient.x;
}
#endif

#ifdef USE_TRANSMISSION_FRAMEBUFFER
fn sampleTransmittedSceneColor(
  position: vec3f,
  normal: vec3f,
  viewDirection: vec3f,
  thickness: f32,
  perceptualRoughness: f32,
  indexOfRefraction: f32
) -> vec3f {
  let refractionDirection = refract(
    -viewDirection,
    normal,
    1.0 / max(indexOfRefraction, 1.0)
  );
  let refractedPosition = position + refractionDirection * thickness;
  let clipPosition = pbrScene.projectionMatrix *
    pbrScene.viewMatrix * vec4f(refractedPosition, 1.0);
  var textureCoordinate = clipPosition.xy / max(clipPosition.w, 0.0001) * 0.5 + 0.5;
  textureCoordinate.y = 1.0 - textureCoordinate.y;
  textureCoordinate = clamp(textureCoordinate, vec2f(0.001), vec2f(0.999));

  let blurRadius = perceptualRoughness * perceptualRoughness * 8.0 /
    max(pbrScene.framebufferSize, vec2f(1.0));
  var sceneColor = textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate,
    0.0
  ).rgb * 0.4;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate + vec2f(blurRadius.x, 0.0),
    0.0
  ).rgb * 0.15;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate - vec2f(blurRadius.x, 0.0),
    0.0
  ).rgb * 0.15;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate + vec2f(0.0, blurRadius.y),
    0.0
  ).rgb * 0.15;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate - vec2f(0.0, blurRadius.y),
    0.0
  ).rgb * 0.15;
  return max(sceneColor, vec3f(0.0));
}

fn getTransmittedSceneColor(
  position: vec3f,
  normal: vec3f,
  viewDirection: vec3f,
  thickness: f32,
  perceptualRoughness: f32
) -> vec3f {
  if (pbrMaterial.dispersion <= 0.0) {
    return sampleTransmittedSceneColor(
      position,
      normal,
      viewDirection,
      thickness,
      perceptualRoughness,
      pbrMaterial.ior
    );
  }

  let halfSpread = (max(pbrMaterial.ior, 1.0) - 1.0) * 0.025 * pbrMaterial.dispersion;
  let indicesOfRefraction = max(
    vec3f(pbrMaterial.ior - halfSpread, pbrMaterial.ior, pbrMaterial.ior + halfSpread),
    vec3f(1.0)
  );
  return vec3f(
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.r
    ).r,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.g
    ).g,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.b
    ).b
  );
}
#endif

fn createClearcoatPBRInfo(
  basePBRInfo: PBRInfo,
  clearcoatNormal: vec3f,
  clearcoatRoughness: f32
) -> PBRInfo {
  let perceptualRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
  let alphaRoughness = perceptualRoughness * perceptualRoughness;
  let NdotV = clamp(abs(dot(clearcoatNormal, basePBRInfo.v)), 0.001, 1.0);

  return PBRInfo(
    basePBRInfo.NdotL,
    NdotV,
    basePBRInfo.NdotH,
    basePBRInfo.LdotH,
    basePBRInfo.VdotH,
    perceptualRoughness,
    0.0,
    vec3f(0.04),
    vec3f(1.0),
    alphaRoughness,
    vec3f(0.0),
    vec3f(0.04),
    clearcoatNormal,
    basePBRInfo.v,
    basePBRInfo.l,
    basePBRInfo.h
  );
}

fn calculateClearcoatContribution(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  clearcoatNormal: vec3f,
  clearcoatFactor: f32,
  clearcoatRoughness: f32
) -> vec3f {
  if (clearcoatFactor <= 0.0) {
    return vec3f(0.0);
  }

  let clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return calculateFinalColor(clearcoatPBRInfo, lightColor) * clearcoatFactor;
}

#ifdef USE_IBL
fn calculateClearcoatIBLContribution(
  pbrInfo: PBRInfo,
  clearcoatNormal: vec3f,
  reflection: vec3f,
  clearcoatFactor: f32,
  clearcoatRoughness: f32,
  shadingToEnvironment: mat3x3f
) -> vec3f {
  if (clearcoatFactor <= 0.0) {
    return vec3f(0.0);
  }

  let clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return getIBLContribution(clearcoatPBRInfo, clearcoatNormal, reflection, shadingToEnvironment) * clearcoatFactor;
}
#endif

fn calculateSheenContribution(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  sheenColor: vec3f,
  sheenRoughness: f32
) -> vec3f {
  if (maxComponent(sheenColor) <= 0.0) {
    return vec3f(0.0);
  }

  let alpha = max(sheenRoughness * sheenRoughness, 0.0001);
  let inverseAlpha = 1.0 / alpha;
  let sineSquared = max(1.0 - pbrInfo.NdotH * pbrInfo.NdotH, 0.0);
  let distribution = (2.0 + inverseAlpha) * pow(sineSquared, inverseAlpha * 0.5) /
    (2.0 * M_PI);
  let visibility = 1.0 / max(
    4.0 * (pbrInfo.NdotL + pbrInfo.NdotV - pbrInfo.NdotL * pbrInfo.NdotV),
    0.0001
  );
  return pbrInfo.NdotL * lightColor * sheenColor * distribution * visibility *
    (1.0 - pbrInfo.metalness);
}

fn calculateAnisotropicLightColor(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  anisotropyTangent: vec3f,
  anisotropyStrength: f32
) -> vec3f {
  if (anisotropyStrength <= 0.0) {
    return calculateFinalColor(pbrInfo, lightColor);
  }

  let anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  let tangentRoughness = mix(
    pbrInfo.alphaRoughness,
    1.0,
    anisotropyStrength * anisotropyStrength
  );
  let bitangentRoughness = clamp(pbrInfo.alphaRoughness, 0.001, 1.0);
  let roughnessProduct = tangentRoughness * bitangentRoughness;
  let distributionVector = vec3f(
    bitangentRoughness * dot(anisotropyTangent, pbrInfo.h),
    tangentRoughness * dot(anisotropyBitangent, pbrInfo.h),
    roughnessProduct * pbrInfo.NdotH
  );
  let distributionFactor = roughnessProduct /
    max(dot(distributionVector, distributionVector), 1.0e-20);
  let distribution = roughnessProduct * distributionFactor * distributionFactor / M_PI;
  let viewMask = pbrInfo.NdotL * length(vec3f(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.v),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.v),
    pbrInfo.NdotV
  ));
  let lightMask = pbrInfo.NdotV * length(vec3f(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.l),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.l),
    pbrInfo.NdotL
  ));
  let visibility = clamp(0.5 / max(viewMask + lightMask, 0.000001), 0.0, 1.0);
  let fresnel = specularReflection(pbrInfo);
  let diffuseContribution = (vec3f(1.0) - fresnel) * diffuse(pbrInfo);
  return pbrInfo.NdotL * lightColor *
    (diffuseContribution + fresnel * distribution * visibility);
}

fn getAnisotropicReflection(
  pbrInfo: PBRInfo,
  anisotropyTangent: vec3f,
  anisotropyStrength: f32
) -> vec3f {
  if (anisotropyStrength <= 0.0) {
    return -normalize(reflect(pbrInfo.v, pbrInfo.n));
  }
  let anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  var anisotropicNormal = normalize(cross(anisotropyBitangent, pbrInfo.v));
  anisotropicNormal = normalize(cross(anisotropicNormal, anisotropyBitangent));
  let bend = anisotropyStrength * (1.0 - pbrInfo.perceptualRoughness);
  return -normalize(reflect(pbrInfo.v, normalize(mix(pbrInfo.n, anisotropicNormal, bend))));
}

fn calculateMaterialLightColor(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  clearcoatNormal: vec3f,
  clearcoatFactor: f32,
  clearcoatRoughness: f32,
  sheenColor: vec3f,
  sheenRoughness: f32,
  anisotropyTangent: vec3f,
  anisotropyStrength: f32
) -> vec3f {
  var color = calculateAnisotropicLightColor(
    pbrInfo,
    lightColor,
    anisotropyTangent,
    anisotropyStrength
  );
  color += calculateClearcoatContribution(
    pbrInfo,
    lightColor,
    clearcoatNormal,
    clearcoatFactor,
    clearcoatRoughness
  );
  color += calculateSheenContribution(pbrInfo, lightColor, sheenColor, sheenRoughness);
  return color;
}

fn PBRInfo_setAmbientLight(pbrInfo: ptr<function, PBRInfo>) {
  (*pbrInfo).NdotL = 1.0;
  (*pbrInfo).NdotH = 0.0;
  (*pbrInfo).LdotH = 0.0;
  (*pbrInfo).VdotH = 1.0;
  (*pbrInfo).l = (*pbrInfo).n;
  (*pbrInfo).h = (*pbrInfo).n;
}

fn PBRInfo_setDirectionalLight(pbrInfo: ptr<function, PBRInfo>, lightDirection: vec3<f32>) {
  let n = (*pbrInfo).n;
  let v = (*pbrInfo).v;
  let l = normalize(lightDirection);             // Vector from surface point to light
  let h = normalize(l + v);                      // Half vector between both l and v

  (*pbrInfo).NdotL = clamp(dot(n, l), 0.001, 1.0);
  (*pbrInfo).NdotH = clamp(dot(n, h), 0.0, 1.0);
  (*pbrInfo).LdotH = clamp(dot(l, h), 0.0, 1.0);
  (*pbrInfo).VdotH = clamp(dot(v, h), 0.0, 1.0);
  (*pbrInfo).l = l;
  (*pbrInfo).h = h;
}

fn PBRInfo_setPointLight(pbrInfo: ptr<function, PBRInfo>, pointLight: PointLight) {
  let light_direction = normalize(pointLight.position - fragmentInputs.pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

fn PBRInfo_setSpotLight(pbrInfo: ptr<function, PBRInfo>, spotLight: SpotLight) {
  let light_direction = normalize(spotLight.position - fragmentInputs.pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

fn calculateFinalColor(pbrInfo: PBRInfo, lightColor: vec3<f32>) -> vec3<f32> {
  // Calculate the shading terms for the microfacet specular shading model
  let F = specularReflection(pbrInfo);
  let G = geometricOcclusion(pbrInfo);
  let D = microfacetDistribution(pbrInfo);

  // Calculation of analytical lighting contribution
  let diffuseContrib = (1.0 - F) * diffuse(pbrInfo);
  let specContrib = F * G * D / (4.0 * pbrInfo.NdotL * pbrInfo.NdotV);
  // Obtain final intensity as reflectance (BRDF) scaled by the energy of the light (cosine law)
  return pbrInfo.NdotL * lightColor * (diffuseContrib + specContrib);
}

// Visibility for the first four spotlights; environment and other lights are unaffected.
var<private> pbr_ambientVisibility: f32 = 1.0;

#ifdef ALPHA_CUTOFF
fn pbr_applyAlphaCutoff(alpha: f32) {
#ifdef ALPHA_VARIANTS
  // A shared variant shader must also accept materials that do not use a mask.
  if (pbrMaterial.alphaCutoffEnabled != 0 && alpha < pbrMaterial.alphaCutoff) {discard;}
#else
  if (alpha < pbrMaterial.alphaCutoff) {discard;}
#endif
}
#endif

/**
 * Evaluates PBR with explicit view and environment coordinates and light visibility.
 * @param vertexColor - Linear vertex color multiplied into the base color.
 * @param viewDirection - Direction from the surface toward the eye, in shading space.
 * @param shadingToEnvironment - Rotation applied to environment directions before scene yaw.
 * @param directionalVisibility - Visibility of the directional light contribution.
 * @param pointVisibility - Visibility of the first four point lights.
 * @param spotVisibility - Visibility of the first four spotlights.
 */
fn pbr_filterColorWithViewAndShadows(vertexColor: vec4f, viewDirection: vec3f, shadingToEnvironment: mat3x3f, directionalVisibility: f32, pointVisibility: vec4f, spotVisibility: vec4f) -> vec4f {
  let normalUV = getMaterialUV(pbrMaterial.normalUVSet, pbrMaterial.normalUVTransform);
  let occlusionUV = getMaterialUV(pbrMaterial.occlusionUVSet, pbrMaterial.occlusionUVTransform);
  let emissiveUV = getMaterialUV(pbrMaterial.emissiveUVSet, pbrMaterial.emissiveUVTransform);
  let lightmapUV = getMaterialUV(pbrMaterial.lightmapUVSet, pbrMaterial.lightmapUVTransform);
  let specularColorUV = getMaterialUV(
    pbrMaterial.specularColorUVSet,
    pbrMaterial.specularColorUVTransform
  );
  let specularIntensityUV = getMaterialUV(
    pbrMaterial.specularIntensityUVSet,
    pbrMaterial.specularIntensityUVTransform
  );
  let transmissionUV = getMaterialUV(
    pbrMaterial.transmissionUVSet,
    pbrMaterial.transmissionUVTransform
  );
  let thicknessUV = getMaterialUV(pbrMaterial.thicknessUVSet, pbrMaterial.thicknessUVTransform);
  let clearcoatUV = getMaterialUV(pbrMaterial.clearcoatUVSet, pbrMaterial.clearcoatUVTransform);
  let clearcoatRoughnessUV = getMaterialUV(
    pbrMaterial.clearcoatRoughnessUVSet,
    pbrMaterial.clearcoatRoughnessUVTransform
  );
  let clearcoatNormalUV = getMaterialUV(
    pbrMaterial.clearcoatNormalUVSet,
    pbrMaterial.clearcoatNormalUVTransform
  );
  let sheenColorUV = getMaterialUV(
    pbrMaterial.sheenColorUVSet,
    pbrMaterial.sheenColorUVTransform
  );
  let sheenRoughnessUV = getMaterialUV(
    pbrMaterial.sheenRoughnessUVSet,
    pbrMaterial.sheenRoughnessUVTransform
  );
  let iridescenceUV = getMaterialUV(
    pbrMaterial.iridescenceUVSet,
    pbrMaterial.iridescenceUVTransform
  );
  let iridescenceThicknessUV = getMaterialUV(
    pbrMaterial.iridescenceThicknessUVSet,
    pbrMaterial.iridescenceThicknessUVTransform
  );
  let anisotropyUV = getMaterialUV(
    pbrMaterial.anisotropyUVSet,
    pbrMaterial.anisotropyUVTransform
  );
  let diffuseTransmissionUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionUVSet,
    pbrMaterial.diffuseTransmissionUVTransform
  );
  let diffuseTransmissionColorUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionColorUVSet,
    pbrMaterial.diffuseTransmissionColorUVTransform
  );
  let multiscatterColorUV = getMaterialUV(
    pbrMaterial.multiscatterColorUVSet,
    pbrMaterial.multiscatterColorUVTransform
  );

  // The albedo may be defined from a base texture or a flat color
  var baseColor: vec4<f32> = pbr_sampleBaseColorMap() * pbrMaterial.baseColorFactor * vertexColor;

  #ifdef ALPHA_CUTOFF
  pbr_applyAlphaCutoff(baseColor.a);
#endif
#ifdef ALPHA_VARIANTS
  // OPAQUE and surviving MASK fragments retain only the caller's opacity.
  if (pbrMaterial.alphaBlendEnabled == 0) {
    baseColor.a = vertexColor.a;
  }
#else
#ifdef ALPHA_CUTOFF
  if (pbrMaterial.alphaCutoffEnabled != 0) {
    baseColor.a = vertexColor.a;
  }
#endif
#endif
#ifdef ALPHA_OPAQUE
  // glTF OPAQUE: the material's alpha is ignored. The caller's vertex color alpha stays.
  baseColor.a = vertexColor.a;
  #endif

  var color = vec3<f32>(0.0, 0.0, 0.0);
  var transmission = 0.0;

  var lightmapIrradiance = vec3<f32>(0.0);
  #ifdef HAS_LIGHTMAP
  if (pbrMaterial.lightmapMapEnabled != 0u) {
    lightmapIrradiance = textureSample(pbr_lightmapSampler, pbr_lightmapSamplerSampler, lightmapUV).rgb * pbrMaterial.lightmapIntensity;
  }
  #endif

  if (pbrMaterial.unlit != 0u) {
    color = baseColor.rgb;
    #ifdef HAS_LIGHTMAP
    if (pbrMaterial.lightmapMapEnabled != 0u) {
      color *= lightmapIrradiance / M_PI * pbr_ambientVisibility;
      #ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled != 0) {
        let ao = textureSample(pbr_occlusionSampler, pbr_occlusionSamplerSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
      #endif
    }
    #endif
  } else {
    // Metallic and Roughness material properties are packed together
    // In glTF, these factors can be specified by fixed scalar values
    // or from a metallic-roughness map
    // Roughness is stored in the 'g' channel, metallic is stored in the 'b' channel.
    // This layout intentionally reserves the 'r' channel for (optional) occlusion map data
    let mrSample = pbr_sampleMetallicRoughnessMap();
    var perceptualRoughness = mrSample.g * pbrMaterial.metallicRoughnessValues.y;
    var metallic = mrSample.b * pbrMaterial.metallicRoughnessValues.x;
    perceptualRoughness = clamp(perceptualRoughness, c_MinRoughness, 1.0);
    metallic = clamp(metallic, 0.0, 1.0);
    let tbn = getTBN(normalUV);
    let n = getNormal(tbn, normalUV);                          // normal at surface point
    perceptualRoughness = widenSpecularRoughness(perceptualRoughness, n);
#ifdef USE_SCENE_PROBE_CAMERA
    let v = normalize(sceneProbeOrigin[0].xyz - fragmentInputs.pbr_vPosition);
#else
    let v = normalize(viewDirection);
#endif  // Vector from surface point to camera
    let NdotV = clamp(abs(dot(n, v)), 0.001, 1.0);
    var useExtendedPBR = false;
    #ifdef USE_MATERIAL_EXTENSIONS
    // These tests only read uniforms. Boolean | avoids the deeply nested short-circuit
    // control flow that stalls WebKit shader compilation for extended materials.
    useExtendedPBR =
      (pbrMaterial.specularColorMapEnabled != 0) |
      (pbrMaterial.specularIntensityMapEnabled != 0) |
      (abs(pbrMaterial.specularIntensityFactor - 1.0) > 0.0001) |
      (maxComponent(abs(pbrMaterial.specularColorFactor - vec3f(1.0))) > 0.0001) |
      (abs(pbrMaterial.ior - 1.5) > 0.0001) |
      (pbrMaterial.dispersion > 0.0001) |
      (pbrMaterial.transmissionMapEnabled != 0) |
      (pbrMaterial.transmissionFactor > 0.0001) |
      (pbrMaterial.diffuseTransmissionMapEnabled != 0) |
      (pbrMaterial.diffuseTransmissionColorMapEnabled != 0) |
      (pbrMaterial.diffuseTransmissionFactor > 0.0001) |
      (pbrMaterial.multiscatterColorMapEnabled != 0) |
      (maxComponent(pbrMaterial.multiscatterColorFactor) > 0.0001) |
      (pbrMaterial.clearcoatMapEnabled != 0) |
      (pbrMaterial.clearcoatRoughnessMapEnabled != 0) |
      (pbrMaterial.clearcoatFactor > 0.0001) |
      (pbrMaterial.clearcoatRoughnessFactor > 0.0001) |
      (pbrMaterial.sheenColorMapEnabled != 0) |
      (pbrMaterial.sheenRoughnessMapEnabled != 0) |
      (maxComponent(pbrMaterial.sheenColorFactor) > 0.0001) |
      (pbrMaterial.sheenRoughnessFactor > 0.0001) |
      (pbrMaterial.iridescenceMapEnabled != 0) |
      (pbrMaterial.iridescenceFactor > 0.0001) |
      (abs(pbrMaterial.iridescenceIor - 1.3) > 0.0001) |
      (abs(pbrMaterial.iridescenceThicknessRange.x - 100.0) > 0.0001) |
      (abs(pbrMaterial.iridescenceThicknessRange.y - 400.0) > 0.0001) |
      (pbrMaterial.anisotropyMapEnabled != 0) |
      (pbrMaterial.anisotropyStrength > 0.0001) |
      (abs(pbrMaterial.anisotropyRotation) > 0.0001) |
      (length(pbrMaterial.anisotropyDirection - vec2f(1.0, 0.0)) > 0.0001);
    #endif

    if (!useExtendedPBR) {
      let alphaRoughness = perceptualRoughness * perceptualRoughness;

      let f0 = vec3<f32>(0.04);
      var diffuseColor = baseColor.rgb * (vec3<f32>(1.0) - f0);
      diffuseColor *= 1.0 - metallic;
      let specularColor = mix(f0, baseColor.rgb, metallic);

      let reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);
      let reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
      let specularEnvironmentR0 = specularColor;
      let specularEnvironmentR90 = vec3<f32>(1.0, 1.0, 1.0) * reflectance90;
      let reflection = -normalize(reflect(v, n));

      var pbrInfo = PBRInfo(
        0.0, // NdotL
        NdotV,
        0.0, // NdotH
        0.0, // LdotH
        0.0, // VdotH
        perceptualRoughness,
        metallic,
        specularEnvironmentR0,
        specularEnvironmentR90,
        alphaRoughness,
        diffuseColor,
        specularColor,
        n,
        v,
        n,
        n
      );

      #ifdef USE_LIGHTS
      PBRInfo_setAmbientLight(&pbrInfo);
      color += calculateFinalColor(pbrInfo, lighting.ambientColor * pbr_ambientVisibility);

      for (var i = 0; i < lighting.directionalLightCount; i++) {
        if (i < lighting.directionalLightCount) {
          PBRInfo_setDirectionalLight(&pbrInfo, -lighting_getDirectionalLight(i).direction);
          color += calculateFinalColor(pbrInfo, lighting_getDirectionalLight(i).color * select(1.0, clamp(directionalVisibility, 0.0, 1.0), i == 0));
        }
      }

      for (var i = 0; i < lighting.pointLightCount; i++) {
        if (i < lighting.pointLightCount) {
          PBRInfo_setPointLight(&pbrInfo, lighting_getPointLight(i));
          let attenuation = getPointLightAttenuation(
            lighting_getPointLight(i),
            distance(lighting_getPointLight(i).position, fragmentInputs.pbr_vPosition)
          );
          color += calculateFinalColor(pbrInfo, lighting_getPointLight(i).color * select(1.0, clamp(pointVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation);
        }
      }

      for (var i = 0; i < lighting.spotLightCount; i++) {
        if (i < lighting.spotLightCount) {
          PBRInfo_setSpotLight(&pbrInfo, lighting_getSpotLight(i));
          let attenuation = getSpotLightAttenuation(
            lighting_getSpotLight(i),
            fragmentInputs.pbr_vPosition
          );
          color += calculateFinalColor(pbrInfo, lighting_getSpotLight(i).color * select(1.0, clamp(spotVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation);
        }
      }
      for (var areaIndex: i32 = 0; areaIndex < areaLighting_getLightCount(); areaIndex++) {
#ifdef USE_AREA_LIGHT_LTC
        color += areaLTC_evaluate(areaIndex, fragmentInputs.pbr_vPosition, pbrInfo.n, pbrInfo.v, pbrInfo.perceptualRoughness, pbrInfo.diffuseColor, pbrInfo.reflectance0, pbrInfo.reflectance90);
#else
        for (var sampleIndex: i32 = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          let sampleLight = areaLighting_getSample(areaIndex, sampleIndex, fragmentInputs.pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(&pbrInfo, sampleLight);
            color += calculateFinalColor(pbrInfo, sampleLight.color);
          }
        }
#endif
      }
      #endif

      let indirectBaseColor = color;
#ifdef USE_IBL
      if (pbrMaterial.IBLenabled != 0) {
        color += getIBLContribution(pbrInfo, n, reflection, shadingToEnvironment);
      }
      #endif

      // The pinned KHR_lightmap draft explicitly defines c_diff = (1 - metallic) * baseColor.
      color += baseColor.rgb * (1.0 - metallic) * lightmapIrradiance / M_PI;
      color = indirectBaseColor + (color - indirectBaseColor) * pbr_ambientVisibility;

      #ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled != 0) {
        let ao = textureSample(pbr_occlusionSampler, pbr_occlusionSamplerSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
      #endif

      var emissive = pbrMaterial.emissiveFactor;
      #ifdef HAS_EMISSIVEMAP
      if (pbrMaterial.emissiveMapEnabled != 0u) {
        emissive *= SRGBtoLINEAR(
          textureSample(pbr_emissiveSampler, pbr_emissiveSamplerSampler, emissiveUV)
        ).rgb;
      }
      #endif
      color += emissive * pbrMaterial.emissiveStrength;

      #ifdef PBR_DEBUG
      color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
      color = mix(color, vec3<f32>(metallic), pbrMaterial.scaleDiffBaseMR.z);
      color = mix(color, vec3<f32>(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
      #endif

      return vec4<f32>(applySceneColorManagement(color), baseColor.a);
    }

    var specularIntensity = pbrMaterial.specularIntensityFactor;
    #ifdef HAS_SPECULARINTENSITYMAP
    if (pbrMaterial.specularIntensityMapEnabled != 0) {
      specularIntensity *= textureSample(
        pbr_specularIntensitySampler,
        pbr_specularIntensitySamplerSampler,
        specularIntensityUV
      ).a;
    }
    #endif

    var specularFactor = pbrMaterial.specularColorFactor;
    #ifdef HAS_SPECULARCOLORMAP
    if (pbrMaterial.specularColorMapEnabled != 0) {
      specularFactor *= SRGBtoLINEAR(
        textureSample(
          pbr_specularColorSampler,
          pbr_specularColorSamplerSampler,
          specularColorUV
        )
      ).rgb;
    }
    #endif

    transmission = pbrMaterial.transmissionFactor;
    #ifdef HAS_TRANSMISSIONMAP
    if (pbrMaterial.transmissionMapEnabled != 0) {
      transmission *= textureSample(
        pbr_transmissionSampler,
        pbr_transmissionSamplerSampler,
        transmissionUV
      ).r;
    }
    #endif
    transmission = clamp(transmission * (1.0 - metallic), 0.0, 1.0);
    var thickness = max(pbrMaterial.thicknessFactor, 0.0);
    #ifdef HAS_THICKNESSMAP
    thickness *= textureSample(
      pbr_thicknessSampler,
      pbr_thicknessSamplerSampler,
      thicknessUV
    ).g;
    #endif

    var diffuseTransmission = clamp(pbrMaterial.diffuseTransmissionFactor, 0.0, 1.0);
    #ifdef HAS_DIFFUSETRANSMISSIONMAP
    if (pbrMaterial.diffuseTransmissionMapEnabled != 0) {
      diffuseTransmission *= textureSample(
        pbr_diffuseTransmissionSampler,
        pbr_diffuseTransmissionSamplerSampler,
        diffuseTransmissionUV
      ).a;
    }
    #endif
    diffuseTransmission *= (1.0 - metallic) * (1.0 - transmission);
    var diffuseTransmissionColor = pbrMaterial.diffuseTransmissionColorFactor;
    #ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
    if (pbrMaterial.diffuseTransmissionColorMapEnabled != 0) {
      diffuseTransmissionColor *= SRGBtoLINEAR(
        textureSample(
          pbr_diffuseTransmissionColorSampler,
          pbr_diffuseTransmissionColorSamplerSampler,
          diffuseTransmissionColorUV
        )
      ).rgb;
    }
    #endif
    var multiscatterColor = pbrMaterial.multiscatterColorFactor;
    #ifdef HAS_MULTISCATTERCOLORMAP
    if (pbrMaterial.multiscatterColorMapEnabled != 0) {
      multiscatterColor *= SRGBtoLINEAR(
        textureSample(
          pbr_multiscatterColorSampler,
          pbr_multiscatterColorSamplerSampler,
          multiscatterColorUV
        )
      ).rgb;
    }
    #endif

    let originalTransmission = transmission;
    var scatterReflection = 0.0;
#ifdef HAS_MATERIAL_SCATTER
    // The draft permits the two-hemisphere approximation for volumes. Keep the
    // sampled thickness for attenuation of the scattered and refracted light.
    var strength = clamp(pbrMaterial.scatterStrengthFactor, 0.0, 1.0);
#ifdef HAS_DIFFUSETRANSMISSIONMAP
    if (pbrMaterial.diffuseTransmissionMapEnabled != 0) {
      strength *= textureSample(
      pbr_diffuseTransmissionSampler,
      pbr_diffuseTransmissionSamplerSampler,
      diffuseTransmissionUV
    ).a;
    }
#endif
    let anisotropy = pbrMaterial.scatterAnisotropy;
    scatterReflection = originalTransmission * strength * (1.0 - anisotropy) * 0.5;
    diffuseTransmission = originalTransmission * strength * (1.0 + anisotropy) * 0.5;
    diffuseTransmissionColor = multiscatterColor;
    transmission *= 1.0 - strength;
#endif

    var clearcoatFactor = pbrMaterial.clearcoatFactor;
    var clearcoatRoughness = pbrMaterial.clearcoatRoughnessFactor;
    #ifdef HAS_CLEARCOATMAP
    if (pbrMaterial.clearcoatMapEnabled != 0) {
      clearcoatFactor *= textureSample(
        pbr_clearcoatSampler,
        pbr_clearcoatSamplerSampler,
        clearcoatUV
      ).r;
    }
    #endif
    #ifdef HAS_CLEARCOATROUGHNESSMAP
    if (pbrMaterial.clearcoatRoughnessMapEnabled != 0) {
      clearcoatRoughness *= textureSample(
        pbr_clearcoatRoughnessSampler,
        pbr_clearcoatRoughnessSamplerSampler,
        clearcoatRoughnessUV
      ).g;
    }
    #endif
    clearcoatFactor = clamp(clearcoatFactor, 0.0, 1.0);
    clearcoatRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
    let clearcoatNormal = getClearcoatNormal(getTBN(clearcoatNormalUV), n, clearcoatNormalUV);
    clearcoatRoughness = widenSpecularRoughness(clearcoatRoughness, clearcoatNormal);

    var sheenColor = pbrMaterial.sheenColorFactor;
    var sheenRoughness = pbrMaterial.sheenRoughnessFactor;
    #ifdef HAS_SHEENCOLORMAP
    if (pbrMaterial.sheenColorMapEnabled != 0) {
      sheenColor *= SRGBtoLINEAR(
        textureSample(
          pbr_sheenColorSampler,
          pbr_sheenColorSamplerSampler,
          sheenColorUV
        )
      ).rgb;
    }
    #endif
    #ifdef HAS_SHEENROUGHNESSMAP
    if (pbrMaterial.sheenRoughnessMapEnabled != 0) {
      sheenRoughness *= textureSample(
        pbr_sheenRoughnessSampler,
        pbr_sheenRoughnessSamplerSampler,
        sheenRoughnessUV
      ).a;
    }
    #endif
    sheenRoughness = clamp(sheenRoughness, c_MinRoughness, 1.0);

    var iridescence = pbrMaterial.iridescenceFactor;
    #ifdef HAS_IRIDESCENCEMAP
    if (pbrMaterial.iridescenceMapEnabled != 0) {
      iridescence *= textureSample(
        pbr_iridescenceSampler,
        pbr_iridescenceSamplerSampler,
        iridescenceUV
      ).r;
    }
    #endif
    iridescence = clamp(iridescence, 0.0, 1.0);
    var iridescenceThickness = pbrMaterial.iridescenceThicknessRange.y;
    #ifdef HAS_IRIDESCENCETHICKNESSMAP
    iridescenceThickness = mix(
      pbrMaterial.iridescenceThicknessRange.x,
      pbrMaterial.iridescenceThicknessRange.y,
      textureSample(
        pbr_iridescenceThicknessSampler,
        pbr_iridescenceThicknessSamplerSampler,
        iridescenceThicknessUV
      ).g
    );
    #endif

    var anisotropyStrength = clamp(pbrMaterial.anisotropyStrength, 0.0, 1.0);
    var anisotropyDirection = normalizeDirection(pbrMaterial.anisotropyDirection);
    #ifdef HAS_ANISOTROPYMAP
    if (pbrMaterial.anisotropyMapEnabled != 0) {
      let anisotropySample = textureSample(
        pbr_anisotropySampler,
        pbr_anisotropySamplerSampler,
        anisotropyUV
      ).rgb;
      anisotropyStrength *= anisotropySample.b;
      let mappedDirection = anisotropySample.rg * 2.0 - 1.0;
      if (length(mappedDirection) > 0.0001) {
        anisotropyDirection = normalize(mappedDirection);
      }
    }
    #endif
    anisotropyDirection = rotateDirection(anisotropyDirection, pbrMaterial.anisotropyRotation);
    var anisotropyTangent =
      normalize(tbn[0] * anisotropyDirection.x + tbn[1] * anisotropyDirection.y);
    if (length(anisotropyTangent) < 0.0001) {
      anisotropyTangent = normalize(tbn[0]);
    }
    // Roughness is authored as perceptual roughness; as is convention,
    // convert to material roughness by squaring the perceptual roughness [2].
    let alphaRoughness = perceptualRoughness * perceptualRoughness;

    let dielectricF0 = getDielectricF0(pbrMaterial.ior);
    var dielectricSpecularF0 = min(
      vec3f(dielectricF0) * specularFactor * specularIntensity,
      vec3f(1.0)
    );
    dielectricSpecularF0 = getIridescenceTint(
      iridescence,
      iridescenceThickness,
      NdotV,
      dielectricSpecularF0
    );
    var diffuseColor = baseColor.rgb * (vec3f(1.0) - dielectricSpecularF0);
    diffuseColor *= (1.0 - metallic) * (1.0 - transmission) * (1.0 - diffuseTransmission);
#ifdef HAS_MATERIAL_SCATTER
    diffuseColor = (baseColor.rgb * (1.0 - metallic) * (1.0 - originalTransmission) +
      multiscatterColor * scatterReflection) * (vec3f(1.0) - dielectricSpecularF0);
#endif
    let metallicReflectance = getIridescenceTint(iridescence, iridescenceThickness, NdotV, baseColor.rgb);
    var specularColor = mix(dielectricSpecularF0, metallicReflectance, metallic);

    let clearcoatViewFresnel = dielectricSchlick(
      0.04,
      clamp(abs(dot(clearcoatNormal, v)), 0.0, 1.0)
    );
    let sheenDirectionalAlbedo = maxComponent(sheenColor) *
      (0.157 + 0.343 * (1.0 - NdotV)) * (1.0 - sheenRoughness * 0.5);
    let baseLayerEnergy = (1.0 - clearcoatFactor * clearcoatViewFresnel) *
      (1.0 - clamp(sheenDirectionalAlbedo, 0.0, 1.0));
    diffuseColor *= baseLayerEnergy;
    specularColor *= baseLayerEnergy;

    // Compute reflectance.
    let reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);

    // For typical incident reflectance range (between 4% to 100%) set the grazing
    // reflectance to 100% for typical fresnel effect.
    // For very low reflectance range on highly diffuse objects (below 4%),
    // incrementally reduce grazing reflectance to 0%.
    let reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
    let specularEnvironmentR0 = specularColor;
    let specularEnvironmentR90 = vec3<f32>(1.0, 1.0, 1.0) * reflectance90;
    let reflection = -normalize(reflect(v, n));

    var pbrInfo = PBRInfo(
      0.0, // NdotL
      NdotV,
      0.0, // NdotH
      0.0, // LdotH
      0.0, // VdotH
      perceptualRoughness,
      metallic,
      specularEnvironmentR0,
      specularEnvironmentR90,
      alphaRoughness,
      diffuseColor,
      specularColor,
      n,
      v,
      n,
      n
    );

    #ifdef USE_LIGHTS
    // Apply ambient light
    PBRInfo_setAmbientLight(&pbrInfo);
    // A uniform ambient light has no half-vector for a directional anisotropic highlight.
    color += calculateMaterialLightColor(
      pbrInfo,
      lighting.ambientColor * pbr_ambientVisibility,
      clearcoatNormal,
      clearcoatFactor,
      clearcoatRoughness,
      sheenColor,
      sheenRoughness,
      anisotropyTangent,
      0.0
    );

    // Apply directional light
    for (var i = 0; i < lighting.directionalLightCount; i++) {
      if (i < lighting.directionalLightCount) {
        PBRInfo_setDirectionalLight(&pbrInfo, -lighting_getDirectionalLight(i).direction);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getDirectionalLight(i).color * select(1.0, clamp(directionalVisibility, 0.0, 1.0), i == 0),
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getDirectionalLight(i).color * select(1.0, clamp(directionalVisibility, 0.0, 1.0), i == 0),
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    // Apply point light
    for (var i = 0; i < lighting.pointLightCount; i++) {
      if (i < lighting.pointLightCount) {
        PBRInfo_setPointLight(&pbrInfo, lighting_getPointLight(i));
        let attenuation = getPointLightAttenuation(
          lighting_getPointLight(i),
          distance(lighting_getPointLight(i).position, fragmentInputs.pbr_vPosition)
        );
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getPointLight(i).color * select(1.0, clamp(pointVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getPointLight(i).color * select(1.0, clamp(pointVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    for (var i = 0; i < lighting.spotLightCount; i++) {
      if (i < lighting.spotLightCount) {
        PBRInfo_setSpotLight(&pbrInfo, lighting_getSpotLight(i));
        let attenuation = getSpotLightAttenuation(lighting_getSpotLight(i), fragmentInputs.pbr_vPosition);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getSpotLight(i).color * select(1.0, clamp(spotVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getSpotLight(i).color * select(1.0, clamp(spotVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }
      for (var areaIndex: i32 = 0; areaIndex < areaLighting_getLightCount(); areaIndex++) {
#ifdef USE_AREA_LIGHT_LTC
        // Unsupported fits retain numerical integration rather than silently dropping material lobes.
        if (anisotropyStrength <= 0.0001 && dot(sheenColor, sheenColor) <= 0.000001 && diffuseTransmission <= 0.0001) {
        color += areaLTC_evaluate(areaIndex, fragmentInputs.pbr_vPosition, pbrInfo.n, pbrInfo.v, pbrInfo.perceptualRoughness, pbrInfo.diffuseColor, pbrInfo.reflectance0, pbrInfo.reflectance90);
        color += clearcoatFactor * areaLTC_specular(areaLighting_getLight(areaIndex), fragmentInputs.pbr_vPosition, clearcoatNormal, pbrInfo.v, clearcoatRoughness, vec3f(0.04), vec3f(1.0));
        } else {
        for (var sampleIndex: i32 = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          let sampleLight = areaLighting_getSample(areaIndex, sampleIndex, fragmentInputs.pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(&pbrInfo, sampleLight);
            color += calculateMaterialLightColor(pbrInfo, sampleLight.color, clearcoatNormal,
              clearcoatFactor, clearcoatRoughness, sheenColor, sheenRoughness, anisotropyTangent, anisotropyStrength);
            color += calculateDiffuseTransmissionLight(pbrInfo, sampleLight.color,
              diffuseTransmissionColor, diffuseTransmission, multiscatterColor, thickness);
          }
        }

        }
#else
        for (var sampleIndex: i32 = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          let sampleLight = areaLighting_getSample(areaIndex, sampleIndex, fragmentInputs.pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(&pbrInfo, sampleLight);
            color += calculateMaterialLightColor(pbrInfo, sampleLight.color, clearcoatNormal,
              clearcoatFactor, clearcoatRoughness, sheenColor, sheenRoughness, anisotropyTangent, anisotropyStrength);
            color += calculateDiffuseTransmissionLight(pbrInfo, sampleLight.color,
              diffuseTransmissionColor, diffuseTransmission, multiscatterColor, thickness);
          }
        }

#endif
      }
    #endif

    let indirectBaseColor = color;
    // Calculate lighting contribution from image based lighting source (IBL)
    #ifdef USE_IBL
    if (pbrMaterial.IBLenabled != 0) {
      color += getIBLContribution(
        pbrInfo,
        n,
        getAnisotropicReflection(pbrInfo, anisotropyTangent, anisotropyStrength),
        shadingToEnvironment
      );
      color += calculateClearcoatIBLContribution(
        pbrInfo,
        clearcoatNormal,
        -normalize(reflect(v, clearcoatNormal)),
        clearcoatFactor,
        clearcoatRoughness,
        shadingToEnvironment
      );
      color += calculateDiffuseTransmissionIBL(
        pbrInfo,
        diffuseTransmissionColor,
        diffuseTransmission,
        multiscatterColor,
        thickness,
        shadingToEnvironment
      );
      color += sheenColor * pbrMaterial.scaleIBLAmbient.x * (1.0 - sheenRoughness) * 0.25;
    }
    #endif

#ifdef HAS_MATERIAL_SCATTER
    color += (baseColor.rgb * (1.0 - metallic) * (1.0 - originalTransmission) +
      multiscatterColor * scatterReflection) * baseLayerEnergy * lightmapIrradiance / M_PI;
#else
    color += baseColor.rgb * (1.0 - metallic) * (1.0 - transmission) *
      (1.0 - diffuseTransmission) * baseLayerEnergy * lightmapIrradiance / M_PI;
#endif

    color = indirectBaseColor + (color - indirectBaseColor) * pbr_ambientVisibility;

    // Apply optional PBR terms for additional (optional) shading
    #ifdef HAS_OCCLUSIONMAP
    if (pbrMaterial.occlusionMapEnabled != 0) {
      let ao = textureSample(pbr_occlusionSampler, pbr_occlusionSamplerSampler, occlusionUV).r;
      color = mix(color, color * ao, pbrMaterial.occlusionStrength);
    }
    #endif

    var emissive = pbrMaterial.emissiveFactor;
    #ifdef HAS_EMISSIVEMAP
    if (pbrMaterial.emissiveMapEnabled != 0u) {
      emissive *= SRGBtoLINEAR(
        textureSample(pbr_emissiveSampler, pbr_emissiveSamplerSampler, emissiveUV)
      ).rgb;
    }
    #endif
    color += emissive * pbrMaterial.emissiveStrength;

    if (transmission > 0.0) {
      #ifdef USE_TRANSMISSION_FRAMEBUFFER
      let dielectricFresnel = getDielectricF0(pbrMaterial.ior);
      let transmissionFresnel = dielectricFresnel +
        (1.0 - dielectricFresnel) * pow(1.0 - NdotV, 5.0);
      let transmittedColor = getTransmittedSceneColor(
        fragmentInputs.pbr_vPosition,
        n,
        v,
        thickness,
        perceptualRoughness
      );
      color += transmittedColor * getVolumeAttenuation(thickness) *
        transmission * (1.0 - transmissionFresnel);
      #else
      color = mix(color, color * getVolumeAttenuation(thickness), transmission);
      #endif
    }

    // This section uses mix to override final color for reference app visualization
    // of various parameters in the lighting equation.
    #ifdef PBR_DEBUG
    // TODO: Figure out how to debug multiple lights

    // color = mix(color, F, pbr_scaleFGDSpec.x);
    // color = mix(color, vec3(G), pbr_scaleFGDSpec.y);
    // color = mix(color, vec3(D), pbr_scaleFGDSpec.z);
    // color = mix(color, specContrib, pbr_scaleFGDSpec.w);

    // color = mix(color, diffuseContrib, pbr_scaleDiffBaseMR.x);
    color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
    color = mix(color, vec3<f32>(metallic), pbrMaterial.scaleDiffBaseMR.z);
    color = mix(color, vec3<f32>(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
    #endif
  }

  #ifdef USE_TRANSMISSION_FRAMEBUFFER
  let alpha = clamp(baseColor.a, 0.0, 1.0);
  #else
  let alpha = clamp(baseColor.a * (1.0 - transmission), 0.0, 1.0);
  #endif
  return vec4<f32>(applySceneColorManagement(color), alpha);
}

// Depth-only passes use the same base-color alpha, vertex color and UV transform.
fn pbr_discardMaskedFragment(vertexColor: vec4f) {
#ifdef ALPHA_CUTOFF
  pbr_applyAlphaCutoff(pbrMaterial.baseColorFactor.a * vertexColor.a * pbr_sampleBaseColorMap().a);
#endif
}

/**
 * Evaluates PBR using the caller's view and environment coordinates.
 * @param vertexColor - Linear vertex color multiplied into the base color.
 * @param viewDirection - Direction from the surface toward the eye, in shading space.
 * @param shadingToEnvironment - Rotation from shading space to the cubemap's +Y-up space.
 */
fn pbr_filterColorWithView(vertexColor: vec4f, viewDirection: vec3f, shadingToEnvironment: mat3x3f) -> vec4f {
  return pbr_filterColorWithViewAndShadows(vertexColor, viewDirection, shadingToEnvironment, 1.0, vec4f(1.0), vec4f(1.0));
}

/** Derives a perspective view direction from the camera position and uses the identity environment basis. */
fn pbr_filterColorWithCameraAndShadows(vertexColor: vec4f, cameraPosition: vec3f, directionalVisibility: f32, pointVisibility: vec4f, spotVisibility: vec4f) -> vec4f {
  return pbr_filterColorWithViewAndShadows(
    vertexColor, cameraPosition - fragmentInputs.pbr_vPosition,
    mat3x3f(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0)), directionalVisibility, pointVisibility, spotVisibility
  );
}

fn pbr_filterColorWithCamera(vertexColor: vec4f, cameraPosition: vec3f) -> vec4f {
  return pbr_filterColorWithCameraAndShadows(vertexColor, cameraPosition, 1.0, vec4f(1.0), vec4f(1.0));
}

#ifndef PBR_USE_EXPLICIT_SURFACE
fn pbr_filterColorWithShadows(vertexColor: vec4<f32>, directionalVisibility: f32, pointVisibility: vec4f, spotVisibility: vec4f) -> vec4<f32> {
  return pbr_filterColorWithCameraAndShadows(vertexColor, pbrProjection.camera, directionalVisibility, pointVisibility, spotVisibility);
}

fn pbr_filterColorWithSpotShadows(vertexColor: vec4f, spotVisibility: vec4f) -> vec4f {
  return pbr_filterColorWithShadows(vertexColor, 1.0, vec4f(1.0), spotVisibility);
}

fn pbr_filterColor(vertexColor: vec4<f32>) -> vec4<f32> {
  return pbr_filterColorWithSpotShadows(vertexColor, vec4f(1.0));
}
#endif
`,$f=`#ifndef PBR_USE_EXPLICIT_SURFACE
layout(std140) uniform pbrProjectionUniforms {
  mat4 modelViewProjectionMatrix;
  mat4 modelMatrix;
  mat4 normalMatrix;
  vec3 camera;
} pbrProjection;
#endif
`,jw=`#ifndef PBR_USE_EXPLICIT_SURFACE
struct pbrProjectionUniforms {
  modelViewProjectionMatrix: mat4x4<f32>,
  modelMatrix: mat4x4<f32>,
  normalMatrix: mat4x4<f32>,
  camera: vec3<f32>
};

@group(0) @binding(auto) var<uniform> pbrProjection: pbrProjectionUniforms;
#endif
`,Ww={name:"pbrProjection",bindingLayout:[{name:"pbrProjection",group:0}],source:jw,vs:$f,fs:$f,getUniforms:t=>t,uniformTypes:{modelViewProjectionMatrix:"mat4x4<f32>",modelMatrix:"mat4x4<f32>",normalMatrix:"mat4x4<f32>",camera:"vec3<f32>"}},Kw={KHRONOS_PBR_NEUTRAL:2},Gf=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],zf=`layout(std140) uniform pbrSceneUniforms {
  float exposure;
  highp int toneMapMode;
  float environmentIntensity;
  float environmentRotation;
  float environmentMipCount;
  highp int outputEncoding;
  vec2 framebufferSize;
  mat4 viewMatrix;
  mat4 projectionMatrix;
} pbrScene;

#ifdef USE_TRANSMISSION_FRAMEBUFFER
uniform sampler2D pbr_transmissionFramebufferSampler;
#endif
`,qw=`struct pbrSceneUniforms {
  exposure: f32,
  toneMapMode: i32,
  environmentIntensity: f32,
  environmentRotation: f32,
  environmentMipCount: f32,
  outputEncoding: i32,
  framebufferSize: vec2<f32>,
  viewMatrix: mat4x4<f32>,
  projectionMatrix: mat4x4<f32>
};

@group(1) @binding(auto) var<uniform> pbrScene: pbrSceneUniforms;

#ifdef USE_TRANSMISSION_FRAMEBUFFER
@group(1) @binding(auto) var pbr_transmissionFramebufferSampler: texture_2d<f32>;
@group(1) @binding(auto) var pbr_transmissionFramebufferSamplerSampler: sampler;
#endif
`,Xw={name:"pbrScene",bindingLayout:[{name:"pbrScene",group:1},{name:"pbr_transmissionFramebufferSampler",group:1}],source:qw,vs:zf,fs:zf,getUniforms:t=>t,uniformTypes:{exposure:"f32",toneMapMode:"i32",environmentIntensity:"f32",environmentRotation:"f32",environmentMipCount:"f32",outputEncoding:"i32",framebufferSize:"vec2<f32>",viewMatrix:"mat4x4<f32>",projectionMatrix:"mat4x4<f32>"},defaultUniforms:{exposure:1,toneMapMode:Kw.KHRONOS_PBR_NEUTRAL,environmentIntensity:1,environmentRotation:Math.PI*.5,environmentMipCount:1,outputEncoding:1,framebufferSize:[1,1],viewMatrix:Gf,projectionMatrix:Gf}},bl={props:{},uniforms:{},defaultUniforms:{unlit:!1,baseColorMapEnabled:!1,baseColorFactor:[1,1,1,1],normalMapEnabled:!1,normalScale:1,emissiveMapEnabled:!1,lightmapMapEnabled:!1,emissiveFactor:[0,0,0],metallicRoughnessValues:[1,1],metallicRoughnessMapEnabled:!1,occlusionMapEnabled:!1,occlusionStrength:1,alphaCutoffEnabled:!1,alphaCutoff:.5,alphaBlendEnabled:!1,IBLenabled:!1,scaleIBLAmbient:[1,1],scaleDiffBaseMR:[0,0,0,0],scaleFGDSpec:[0,0,0,0],specularColorFactor:[1,1,1],specularIntensityFactor:1,specularColorMapEnabled:!1,specularIntensityMapEnabled:!1,ior:1.5,transmissionFactor:0,transmissionMapEnabled:!1,thicknessFactor:0,attenuationDistance:1e9,attenuationColor:[1,1,1],clearcoatFactor:0,clearcoatRoughnessFactor:0,clearcoatMapEnabled:!1,clearcoatRoughnessMapEnabled:!1,sheenColorFactor:[0,0,0],sheenRoughnessFactor:0,sheenColorMapEnabled:!1,sheenRoughnessMapEnabled:!1,iridescenceFactor:0,iridescenceIor:1.3,iridescenceThicknessRange:[100,400],iridescenceMapEnabled:!1,anisotropyStrength:0,anisotropyRotation:0,anisotropyDirection:[1,0],anisotropyMapEnabled:!1,emissiveStrength:1,lightmapIntensity:1,scatterStrengthFactor:0,dispersion:0,baseColorUVSet:0,baseColorUVTransform:[1,0,0,0,1,0,0,0,1],metallicRoughnessUVSet:0,metallicRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],normalUVSet:0,normalUVTransform:[1,0,0,0,1,0,0,0,1],occlusionUVSet:0,occlusionUVTransform:[1,0,0,0,1,0,0,0,1],emissiveUVSet:0,lightmapUVSet:0,emissiveUVTransform:[1,0,0,0,1,0,0,0,1],lightmapUVTransform:[1,0,0,0,1,0,0,0,1],specularColorUVSet:0,specularColorUVTransform:[1,0,0,0,1,0,0,0,1],specularIntensityUVSet:0,specularIntensityUVTransform:[1,0,0,0,1,0,0,0,1],transmissionUVSet:0,transmissionUVTransform:[1,0,0,0,1,0,0,0,1],thicknessUVSet:0,thicknessUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatUVSet:0,clearcoatUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatRoughnessUVSet:0,clearcoatRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatNormalUVSet:0,clearcoatNormalUVTransform:[1,0,0,0,1,0,0,0,1],sheenColorUVSet:0,sheenColorUVTransform:[1,0,0,0,1,0,0,0,1],sheenRoughnessUVSet:0,sheenRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],iridescenceUVSet:0,iridescenceUVTransform:[1,0,0,0,1,0,0,0,1],iridescenceThicknessUVSet:0,iridescenceThicknessUVTransform:[1,0,0,0,1,0,0,0,1],anisotropyUVSet:0,anisotropyUVTransform:[1,0,0,0,1,0,0,0,1],bumpFactor:1,bumpMapEnabled:!1,diffuseTransmissionFactor:0,diffuseTransmissionMapEnabled:!1,diffuseTransmissionColorFactor:[1,1,1],diffuseTransmissionColorMapEnabled:!1,multiscatterColorFactor:[0,0,0],multiscatterColorMapEnabled:!1,scatterAnisotropy:0,bumpUVSet:0,bumpUVTransform:[1,0,0,0,1,0,0,0,1],diffuseTransmissionUVSet:0,diffuseTransmissionUVTransform:[1,0,0,0,1,0,0,0,1],diffuseTransmissionColorUVSet:0,diffuseTransmissionColorUVTransform:[1,0,0,0,1,0,0,0,1],multiscatterColorUVSet:0,multiscatterColorUVTransform:[1,0,0,0,1,0,0,0,1]},name:"pbrMaterial",firstBindingSlot:0,bindingLayout:[{name:"pbrMaterial",group:3},{name:"pbr_baseColorSampler",group:3},{name:"pbr_normalSampler",group:3},{name:"pbr_emissiveSampler",group:3},{name:"pbr_lightmapSampler",group:3},{name:"pbr_metallicRoughnessSampler",group:3},{name:"pbr_occlusionSampler",group:3},{name:"pbr_specularColorSampler",group:3},{name:"pbr_specularIntensitySampler",group:3},{name:"pbr_transmissionSampler",group:3},{name:"pbr_thicknessSampler",group:3},{name:"pbr_clearcoatSampler",group:3},{name:"pbr_clearcoatRoughnessSampler",group:3},{name:"pbr_clearcoatNormalSampler",group:3},{name:"pbr_sheenColorSampler",group:3},{name:"pbr_sheenRoughnessSampler",group:3},{name:"pbr_iridescenceSampler",group:3},{name:"pbr_iridescenceThicknessSampler",group:3},{name:"pbr_anisotropySampler",group:3},{name:"pbr_bumpSampler",group:3},{name:"pbr_diffuseTransmissionSampler",group:3},{name:"pbr_diffuseTransmissionColorSampler",group:3},{name:"pbr_multiscatterColorSampler",group:3}],dependencies:[Hp,$w,Uw,Ww,Xw],source:Hw,vs:Gw,fs:zw,defines:{LIGHTING_FRAGMENT:!0,HAS_NORMALMAP:!1,HAS_EMISSIVEMAP:!1,HAS_LIGHTMAP:!1,HAS_OCCLUSIONMAP:!1,HAS_BASECOLORMAP:!1,HAS_METALROUGHNESSMAP:!1,HAS_SPECULARCOLORMAP:!1,HAS_SPECULARINTENSITYMAP:!1,HAS_TRANSMISSIONMAP:!1,HAS_THICKNESSMAP:!1,HAS_CLEARCOATMAP:!1,HAS_CLEARCOATROUGHNESSMAP:!1,HAS_CLEARCOATNORMALMAP:!1,HAS_SHEENCOLORMAP:!1,HAS_SHEENROUGHNESSMAP:!1,HAS_IRIDESCENCEMAP:!1,HAS_IRIDESCENCETHICKNESSMAP:!1,HAS_ANISOTROPYMAP:!1,HAS_BUMPMAP:!1,HAS_DIFFUSETRANSMISSIONMAP:!1,HAS_DIFFUSETRANSMISSIONCOLORMAP:!1,HAS_MULTISCATTERCOLORMAP:!1,USE_MATERIAL_EXTENSIONS:!1,ALPHA_CUTOFF:!1,ALPHA_OPAQUE:!1,ALPHA_VARIANTS:!1,USE_IBL:!1,PBR_DEBUG:!1},getUniforms:t=>t,uniformTypes:{unlit:"i32",baseColorMapEnabled:"i32",baseColorFactor:"vec4<f32>",normalMapEnabled:"i32",normalScale:"f32",emissiveMapEnabled:"i32",emissiveFactor:"vec3<f32>",metallicRoughnessValues:"vec2<f32>",metallicRoughnessMapEnabled:"i32",occlusionMapEnabled:"i32",occlusionStrength:"f32",alphaCutoffEnabled:"i32",alphaCutoff:"f32",alphaBlendEnabled:"i32",specularColorFactor:"vec3<f32>",specularIntensityFactor:"f32",specularColorMapEnabled:"i32",specularIntensityMapEnabled:"i32",ior:"f32",transmissionFactor:"f32",transmissionMapEnabled:"i32",thicknessFactor:"f32",attenuationDistance:"f32",attenuationColor:"vec3<f32>",clearcoatFactor:"f32",clearcoatRoughnessFactor:"f32",clearcoatMapEnabled:"i32",clearcoatRoughnessMapEnabled:"i32",sheenColorFactor:"vec3<f32>",sheenRoughnessFactor:"f32",sheenColorMapEnabled:"i32",sheenRoughnessMapEnabled:"i32",iridescenceFactor:"f32",iridescenceIor:"f32",iridescenceThicknessRange:"vec2<f32>",iridescenceMapEnabled:"i32",anisotropyStrength:"f32",anisotropyRotation:"f32",anisotropyDirection:"vec2<f32>",anisotropyMapEnabled:"i32",emissiveStrength:"f32",dispersion:"f32",IBLenabled:"i32",scaleIBLAmbient:"vec2<f32>",scaleDiffBaseMR:"vec4<f32>",scaleFGDSpec:"vec4<f32>",baseColorUVSet:"i32",baseColorUVTransform:"mat3x3<f32>",metallicRoughnessUVSet:"i32",metallicRoughnessUVTransform:"mat3x3<f32>",normalUVSet:"i32",normalUVTransform:"mat3x3<f32>",occlusionUVSet:"i32",occlusionUVTransform:"mat3x3<f32>",emissiveUVSet:"i32",emissiveUVTransform:"mat3x3<f32>",specularColorUVSet:"i32",specularColorUVTransform:"mat3x3<f32>",specularIntensityUVSet:"i32",specularIntensityUVTransform:"mat3x3<f32>",transmissionUVSet:"i32",transmissionUVTransform:"mat3x3<f32>",thicknessUVSet:"i32",thicknessUVTransform:"mat3x3<f32>",clearcoatUVSet:"i32",clearcoatUVTransform:"mat3x3<f32>",clearcoatRoughnessUVSet:"i32",clearcoatRoughnessUVTransform:"mat3x3<f32>",clearcoatNormalUVSet:"i32",clearcoatNormalUVTransform:"mat3x3<f32>",sheenColorUVSet:"i32",sheenColorUVTransform:"mat3x3<f32>",sheenRoughnessUVSet:"i32",sheenRoughnessUVTransform:"mat3x3<f32>",iridescenceUVSet:"i32",iridescenceUVTransform:"mat3x3<f32>",iridescenceThicknessUVSet:"i32",iridescenceThicknessUVTransform:"mat3x3<f32>",anisotropyUVSet:"i32",anisotropyUVTransform:"mat3x3<f32>",bumpFactor:"f32",bumpMapEnabled:"i32",diffuseTransmissionFactor:"f32",diffuseTransmissionMapEnabled:"i32",diffuseTransmissionColorFactor:"vec3<f32>",diffuseTransmissionColorMapEnabled:"i32",multiscatterColorFactor:"vec3<f32>",multiscatterColorMapEnabled:"i32",scatterAnisotropy:"f32",bumpUVSet:"i32",bumpUVTransform:"mat3x3<f32>",diffuseTransmissionUVSet:"i32",diffuseTransmissionUVTransform:"mat3x3<f32>",diffuseTransmissionColorUVSet:"i32",diffuseTransmissionColorUVTransform:"mat3x3<f32>",multiscatterColorUVSet:"i32",multiscatterColorUVTransform:"mat3x3<f32>",lightmapMapEnabled:"i32",lightmapIntensity:"f32",lightmapUVSet:"i32",lightmapUVTransform:"mat3x3<f32>",scatterStrengthFactor:"f32"}};class Yw extends dt{device;buffer;byteOffset=0;constructor(e,n){super(n),this.device=e}prepare(e){if(!this.buffer||this.buffer.byteLength<e){const n=Math.max(1024,(this.buffer?.byteLength??0)*2,e),i=this.adopt(this.device.createBuffer({id:"batch-uniforms",byteLength:n,usage:H.UNIFORM|H.COPY_DST}));this.buffer&&this.destroyResourceIfOwned(this.buffer),this.buffer=i}this.byteOffset=0}getAlignedByteLength(e){const n=this.device.limits.minUniformBufferOffsetAlignment||1;return Math.ceil(e/n)*n}write(e){$(this.buffer&&this.byteOffset+e.byteLength<=this.buffer.byteLength);const n={buffer:this.buffer,offset:this.byteOffset,size:e.byteLength};return this.buffer.write(e,n.offset),this.byteOffset+=this.getAlignedByteLength(e.byteLength),n}onDestroy(){this.buffer=void 0,this.byteOffset=0}}function Zw(t,e){const n={},i="Values";if(t.attributes.length===0&&!t.varyings?.length)return{"No attributes or varyings":{[i]:"N/A"}};for(const r of t.attributes)if(r){const s=`${r.location} ${r.name}: ${r.type}`;n[`in ${s}`]={[i]:r.stepMode||"vertex"}}for(const r of t.varyings||[]){const s=`${r.location} ${r.name}`;n[`out ${s}`]={[i]:JSON.stringify(r)}}return n}const Hf="__debugFramebufferState",ua=8;function Jw(t,e,n){if(t.device.type!=="webgl")return;const i=tM(t.device);if(!i.flushing){if(iM(t)){Qw(t,n,i);return}e&&nM(e)&&e.handle!==null&&(i.queuedFramebuffers.includes(e)||i.queuedFramebuffers.push(e))}}function Qw(t,e,n){if(n.queuedFramebuffers.length===0)return;const i=t.device,{gl:r}=i,s=r.getParameter(36010),o=r.getParameter(36006),[a,c]=t.device.getDefaultCanvasContext().getDrawingBufferSize();let l=jf(e.top,ua);const u=jf(e.left,ua);n.flushing=!0;try{for(const f of n.queuedFramebuffers){const[h,d,p,m,g]=eM({framebuffer:f,targetWidth:a,targetHeight:c,topPx:l,leftPx:u,minimap:e.minimap});r.bindFramebuffer(36008,f.handle),r.bindFramebuffer(36009,null),r.blitFramebuffer(0,0,f.width,f.height,h,d,p,m,16384,9728),l+=g+ua}}finally{r.bindFramebuffer(36008,s),r.bindFramebuffer(36009,o),n.flushing=!1}}function eM(t){const{framebuffer:e,targetWidth:n,targetHeight:i,topPx:r,leftPx:s}=t,o=Math.max(Math.floor(n/4),1),a=Math.max(Math.floor(i/4),1),c=Math.min(o/e.width,a/e.height),l=Math.max(Math.floor(e.width*c),1),u=Math.max(Math.floor(e.height*c),1),f=s,h=Math.max(i-r-u,0),d=f+l,p=h+u;return[f,h,d,p,u]}function tM(t){return t.userData[Hf]||={flushing:!1,queuedFramebuffers:[]},t.userData[Hf]}function nM(t){return"colorAttachments"in t}function iM(t){const e=t.props.framebuffer;return!e||e.handle===null}function jf(t,e){if(!t)return e;const n=Number.parseInt(t,10);return Number.isFinite(n)?n:e}function hr(t,e,n){if(t===e)return!0;if(!n||!t||!e)return!1;if(Array.isArray(t)){if(!Array.isArray(e)||t.length!==e.length)return!1;for(let i=0;i<t.length;i++)if(!hr(t[i],e[i],n-1))return!1;return!0}if(Array.isArray(e))return!1;if(typeof t=="object"&&typeof e=="object"){const i=t,r=e,s=Object.keys(t),o=Object.keys(e);if(s.length!==o.length)return!1;for(const a of s)if(!e.hasOwnProperty(a)||!hr(i[a],r[a],n-1))return!1;return!0}return!1}class rM{bufferLayouts;constructor(e){this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find(n=>n.name===e)||null}getAttributeNamesForBuffer(e){return Za(e)}mergeBufferLayouts(e,n){const i=[...e];for(const r of n){const s=i.findIndex(o=>o.name===r.name);s<0?i.push(r):i[s]=r}return i}}function Wf(t,e){const n=B1(t),i=e.slice();return i.sort((r,s)=>{const o=gf(Za(r).map(c=>n[c])),a=gf(Za(s).map(c=>n[c]));return o-a}),i}function Kf(t,e){if(!t||!e.some(i=>i.bindingLayout?.length))return t;const n={...t,bindings:t.bindings.map(i=>({...i}))};"attributes"in(t||{})&&(n.attributes=t?.attributes||[]);for(const i of e)for(const r of i.bindingLayout||[])for(const s of cM(r.name)){const o=n.bindings.find(a=>a.name===s);o?.group===0&&(o.group=r.group),o&&r.visibility!==void 0&&(o.visibility=r.visibility),o?.type==="texture"&&r.sampleType!==void 0&&(o.sampleType=r.sampleType)}return n}function sM(t,e,n=[]){return t?e?{...t,attributes:t.attributes.length?fM(t.attributes,e.attributes.filter(i=>n.includes(i.name))):e.attributes,bindings:uM(t.bindings,e.bindings)}:t:e}function vl(t){return!!(t.uniformTypes&&!lM(t.uniformTypes))}function oM(t){const e=[];for(const n of t){const i=al(n),r=new Set([n.vs,n.fs].flatMap(o=>o?cl(o).filter(a=>a.isStd140).map(a=>a.blockName):[])),s=r.has(i)?i:r.size===1?r.values().next().value:void 0;vl(n)&&s&&e.push({name:s,uniformTypes:n.uniformTypes})}return e}function aM(t,e){const n=[],i=new Set;for(const r of[...t||[],...e||[]])i.has(r.name)||(i.add(r.name),n.push(r));return n}function cM(t){const e=new Set([t,`${t}Uniforms`]);return t.endsWith("Uniforms")||e.add(`${t}Sampler`),[...e]}function lM(t){for(const e in t)return!1;return!0}function uM(t,e){const n=t.map(s=>({...s})),i=new Set(t.map(s=>s.name)),r=new Set(t.map(s=>`${s.group}:${s.location}`));for(const s of e){const o=`${s.group}:${s.location}`;!i.has(s.name)&&!r.has(o)&&n.push({...s})}return n}function fM(t,e){const n=t.map(s=>({...s})),i=new Map(t.map(s=>[s.name,s])),r=new Map(t.map(s=>[s.location,s]));for(const s of e){const o=i.get(s.name);if(o){if(o.type!==s.type||o.location!==s.location)throw new Error(`Shader attribute "${s.name}" conflicts with its inferred type or location`);continue}const a=r.get(s.location);if(a)throw new Error(`Shader attributes "${a.name}" and "${s.name}" both use location ${s.location}`);n.push({...s})}return n}const hM=Symbol(),dM=Symbol(),fa={};function Wp(t="id"){fa[t]=fa[t]||1;const e=fa[t]++;return`${t}-${e}`}const pM=H.DEBUG_DATA_MAX_LENGTH;class xt extends dt{[hM]=!0;device;id;ready;usage;props;isReady=!0;generation=0;updateTimestamp;debugData=new ArrayBuffer(0);_debugDataEnabled;_maxDebugDataByteLength;_buffer;get buffer(){return this._buffer}get byteLength(){return this._buffer.byteLength}get[Symbol.toStringTag](){return"DynamicBuffer"}toString(){return`DynamicBuffer:"${this.id}":${this.byteLength}B`}toJSON(){return this.toString()}constructor(e,n){super();const{debugData:i=!1,buffer:r,owner:s,...o}=n;if(r&&r.device!==e)throw new Error("DynamicBuffer adopted buffers must belong to the supplied device");if(r&&(o.byteLength!==void 0||o.data!==void 0))throw new Error("DynamicBuffer cannot combine an adopted buffer with byteLength or data");const a=n.id||r?.id||Wp("dynamic-buffer"),c={...o,id:a,usage:o.usage??r?.usage,indexType:o.indexType??r?.indexType};(c.usage||0)&H.INDEX&&!c.indexType&&(o.data instanceof Uint32Array?c.indexType="uint32":o.data instanceof Uint16Array?c.indexType="uint16":o.data instanceof Uint8Array&&(c.indexType="uint8")),delete c.data,delete c.byteOffset,this.device=e,this.id=a,this.props=c,this.usage=c.usage||0,this._debugDataEnabled=!!i,this._maxDebugDataByteLength=typeof i=="object"&&i.maxByteLength!==void 0?i.maxByteLength:pM,this._buffer=r??this.device.createBuffer({...o,id:a}),this.ready=Promise.resolve(this._buffer),this.updateTimestamp=this._buffer.updateTimestamp,this._resetDebugData(this._buffer.byteLength),o.data&&this._writeDebugData(o.data,o.byteOffset||0);try{this.adopt(this._buffer),s!==void 0&&this.transferOwnershipTo(s)}catch(l){throw r?.owner===this&&r.transferOwnershipTo(void 0),this.destroy(),l}}write(e,n=0){this._buffer.write(e,n),this._touch(),this._writeDebugData(e,n)}async mapAndWriteAsync(e,n=0,i=this.byteLength-n){let r=null;await this._buffer.mapAndWriteAsync(async(s,o)=>{await e(s,o),r=new Uint8Array(s.slice(0,i))},n,i),this._touch(),r&&this._writeDebugData(r,n)}async readAsync(e=0,n=this.byteLength-e){const i=await this._buffer.readAsync(e,n);return this._writeDebugData(i,e)&&this._touch(),i}async mapAndReadAsync(e,n=0,i=this.byteLength-n){let r=null;const s=await this._buffer.mapAndReadAsync(async(o,a)=>(r=new Uint8Array(o.slice(0)),await e(o,a)),n,i);return r&&this._writeDebugData(r,n)&&this._touch(),s}resize(e){$(!this.destroyed);const{byteLength:n,preserveData:i=!1}=e;if(n===this.byteLength)return!1;const r=Math.min(e.copyByteLength??Math.min(this.byteLength,n),this.byteLength,n),s=this._buffer,o=this.debugData.slice(0),{data:a,byteOffset:c,...l}=this.props,u=this.device.createBuffer({...l,byteLength:n});try{this.takeOwnershipOf(u),i&&r>0&&this._copyBufferContents(s,u,r)}catch(f){throw u.destroy(),f}return this._buffer=u,this._resetDebugData(n),i&&o.byteLength>0&&this._writeDebugData(o,0),this.destroyResourceIfOwned(s),this.generation++,this._touch(),!0}ensureSize(e,n){return e<=this.byteLength?!1:this.resize({byteLength:e,preserveData:n?.preserveData})}getBinding(e){return e?.offset===void 0&&e?.size===void 0?this._buffer:{buffer:this._buffer,offset:e?.offset,size:e?.size}}onDestroy(){this.debugData=new ArrayBuffer(0)}_copyBufferContents(e,n,i){const r=this.device.type==="webgpu"?Math.ceil(i/4)*4:i,s=this.device.createCommandEncoder();s.copyBufferToBuffer({sourceBuffer:e,destinationBuffer:n,size:r}),this.device.submit(s.finish())}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_resetDebugData(e){if(!this._debugDataEnabled){this.debugData=new ArrayBuffer(0);return}this.debugData=new ArrayBuffer(Math.min(e,this._maxDebugDataByteLength))}_writeDebugData(e,n){if(!this._debugDataEnabled||this.debugData.byteLength===0||n>=this.debugData.byteLength)return!1;const i=ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e),r=new Uint8Array(this.debugData),s=Math.min(i.byteLength,r.byteLength-n);return r.set(i.subarray(0,s),n),s>0}}function Ci(t){return t!==null&&typeof t=="object"&&"buffer"in t}function mM(t){return t instanceof xt?t:Ci(t)&&t.buffer instanceof xt?t.buffer:null}function gM(t){return t instanceof xt?t.buffer:t}function Kp(t){return{buffer:gM(t.buffer),offset:t.offset,size:t.size}}function yM(t){return{type:t.type,shaderLanguage:t.info.shadingLanguage,shaderLanguageVersion:t.info.shadingLanguageVersion,gpu:t.info.gpu,limits:t.limits,features:t.features}}const qp={"+X":0,"-X":1,"+Y":2,"-Y":3,"+Z":4,"-Z":5};function Zi(t){return t?Array.isArray(t)?t[0]??null:t:null}function bM(t){const{dimension:e,data:n}=t;if(!n)return null;switch(e){case"1d":{const i=Zi(n);if(!i)return null;const{width:r}=Ji(i);return{width:r,height:1}}case"2d":{if(ArrayBuffer.isView(n))return null;const i=Zi(n);return i?Ji(i):null}case"3d":case"2d-array":{if(!Array.isArray(n)||n.length===0)return null;const i=Zi(n[0]);return i?Ji(i):null}case"cube":{const i=Object.keys(n)[0]??null;if(!i)return null;const r=n[i],s=Zi(r);return s?Ji(s):null}case"cube-array":{if(!Array.isArray(n)||n.length===0)return null;const i=n[0],r=Object.keys(i)[0]??null;if(!r)return null;const s=Zi(i[r]);return s?Ji(s):null}default:return null}}function Ji(t){if(qc(t))return dp(t);if(typeof t=="object"&&"width"in t&&"height"in t)return{width:t.width,height:t.height};throw new Error("Unsupported mip-level data")}function vM(t){return typeof t=="object"&&t!==null&&"data"in t&&"width"in t&&"height"in t}function _M(t){return ArrayBuffer.isView(t)}function Xp(t){const{textureFormat:e,format:n}=t;if(e&&n&&e!==n)throw new Error(`Conflicting texture formats "${e}" and "${n}" provided for the same mip level`);return e??n}function Yp(t){const e=qp[t];if(e===void 0)throw new Error(`Invalid cube face: ${t}`);return e}function xM(t,e){return 6*t+Yp(e)}function Zp(t){throw new Error("setTexture1DData not supported in WebGL.")}function SM(t){return Array.isArray(t)?t:[t]}function Bi(t,e,n,i){const r=SM(e),s=t,o=[];for(let a=0;a<r.length;a++){const c=r[a];if(qc(c))o.push({type:"external-image",image:c,z:s,mipLevel:a});else if(vM(c))o.push({type:"texture-data",data:c,textureFormat:Xp(c),z:s,mipLevel:a});else if(_M(c)&&n)o.push({type:"texture-data",data:{data:c,width:Math.max(1,n.width>>a),height:Math.max(1,n.height>>a),...i?{format:i}:{}},textureFormat:i,z:s,mipLevel:a});else throw new Error("Unsupported 2D mip-level payload")}return o}function Jp(t){const e=[];for(let n=0;n<t.length;n++)e.push(...Bi(n,t[n]));return e}function Qp(t){const e=[];for(let n=0;n<t.length;n++)e.push(...Bi(n,t[n]));return e}function em(t){const e=[];for(const[n,i]of Object.entries(t)){const r=Yp(n);e.push(...Bi(r,i))}return e}function tm(t){const e=[];return t.forEach((n,i)=>{for(const[r,s]of Object.entries(n)){const o=xM(i,r);e.push(...Bi(o,s))}}),e}class _l extends dt{[dM]=!0;device;id;props;_texture=null;_sampler=null;_view=null;ready;isReady=!1;generation=0;updateTimestamp;loadController=new AbortController;resolveReady=()=>{};rejectReady;get texture(){if(!this._texture)throw new Error("Texture not initialized yet");return this._texture}get sampler(){if(!this._sampler)throw new Error("Sampler not initialized yet");return this._sampler}get view(){if(!this._view)throw new Error("View not initialized yet");return this._view}get[Symbol.toStringTag](){return"DynamicTexture"}toString(){const e=this._texture?.width??this.props.width??"?",n=this._texture?.height??this.props.height??"?";return`DynamicTexture:"${this.id}":${e}x${n}px:(${this.isReady?"ready":"loading..."})`}resolveTextureBinding(e){return this.isReady?this.texture:null}constructor(e,n){super(),this.device=e;const i=Wp("dynamic-texture"),r=n;this.props={..._l.defaultProps,id:i,...n,data:null},this.id=this.props.id,this.ready=new Promise((s,o)=>{this.resolveReady=s,this.rejectReady=o}),this.updateTimestamp=this.device.incrementTimestamp(),this._initializeOwner(n.owner),this.initAsync(r)}async initAsync(e){const n=e.signal?AbortSignal.any([e.signal,this.loadController.signal]):this.loadController.signal;let i;const r=new Promise((o,a)=>{i=a}),s=()=>i(n.reason);try{const{data:o}=e,a=typeof o=="function"?n.aborted?void 0:o(n):o;n.addEventListener("abort",s,{once:!0}),n.aborted&&s();const c=await Promise.race([r,oc(a)]);n.throwIfAborted();const l={dimension:e.dimension??"2d",data:c??null},u=l.data?wM({...l,width:e.width,height:e.height,format:e.format}):[],f="format"in e&&e.format!==void 0,h="usage"in e&&e.usage!==void 0,p=(()=>{if(this.props.width&&this.props.height)return{width:this.props.width,height:this.props.height};const w=bM(l);return w||{width:this.props.width||1,height:this.props.height||1}})();if(!p||p.width<=0||p.height<=0)throw new Error(`${this} size could not be determined or was zero`);const m=MM(this.device,u,p,{format:f?e.format:void 0}),g=m.format??this.props.format,b={...this.props,owner:this,...p,format:g,mipLevels:1,data:void 0};this.device.isTextureFormatCompressed(g)&&!h&&(b.usage=ue.SAMPLE|ue.COPY_DST);const v=this.props.mipmaps&&!m.hasExplicitMipChain&&!this.device.isTextureFormatCompressed(g);if(this.device.type==="webgpu"&&v){const w=this.props.dimension==="3d"?ue.SAMPLE|ue.STORAGE|ue.COPY_DST|ue.COPY_SRC:ue.SAMPLE|ue.RENDER|ue.COPY_DST|ue.COPY_SRC;b.usage|=w}const y=this.device.getMipLevelCount(b.width,b.height),_=m.hasExplicitMipChain?m.mipLevels:this.props.mipLevels==="auto"?y:Math.max(1,Math.min(y,this.props.mipLevels??1)),x={...b,mipLevels:_};this._texture=this.device.createTexture(x),this._sampler=this.texture.sampler,this._view=this.texture.view,this._touchGeneration(),m.subresources.length&&this._setTextureSubresources(m.subresources),this.props.mipmaps&&!m.hasExplicitMipChain&&!v&&D.warn(`${this} skipping auto-generated mipmaps for compressed texture format`)(),v&&this.generateMipmaps(),this.isReady=!0,this.resolveReady(this.texture),D.info(1,`${this} created`)()}catch(o){const a=n.aborted?n.reason:o instanceof Error?o:new Error(String(o));n.aborted&&this.ready.catch(()=>{}),this.rejectReady?.(a),this.rejectReady=void 0,this.destroy()}finally{n.removeEventListener("abort",s)}}onDestroy(){this.isReady||this.loadController.abort(),!this.isReady&&this.rejectReady&&(this.ready.catch(()=>{}),this.rejectReady(new Error("DynamicTexture destroyed before ready"))),this._texture&&(this._texture=null,this._sampler=null,this._view=null),this.isReady=!1}generateMipmaps(){this.device.type==="webgl"?(this.texture.generateMipmapsWebGL(),this._touch()):this.device.type==="webgpu"?(this.device.generateMipmapsWebGPU(this.texture),this._touch()):D.warn(`${this} mipmaps not supported on ${this.device.type}`)}setSampler(e={}){this._checkReady(),this.texture.setSampler(e),this._sampler=this.texture.sampler,this._touchGeneration()}async readBuffer(e={}){this.isReady||await this.ready;const n=e.width??this.texture.width,i=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,s=this.texture.computeMemoryLayout({width:n,height:i,depthOrArrayLayers:r}),o=this.device.createBuffer({byteLength:s.byteLength,usage:H.COPY_DST|H.MAP_READ});this.texture.readBuffer({...e,width:n,height:i,depthOrArrayLayers:r},o);const a=this.device.createFence();return await a.signaled,a.destroy(),o}async readAsync(e={}){this.isReady||await this.ready;const n=e.width??this.texture.width,i=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,s=this.texture.computeMemoryLayout({width:n,height:i,depthOrArrayLayers:r}),o=await this.readBuffer(e),a=await o.readAsync(0,s.byteLength);return o.destroy(),a.buffer instanceof ArrayBuffer?a.buffer:a.slice().buffer}resize(e){if(this._checkReady(),e.width===this.texture.width&&e.height===this.texture.height)return!1;const n=this.texture;return this._texture=n.clone({...e,owner:this}),this._sampler=this.texture.sampler,this._view=this.texture.view,this.destroyResourceIfOwned(n),this._touchGeneration(),D.info(`${this} resized`),!0}getCubeFaceIndex(e){const n=qp[e];if(n===void 0)throw new Error(`Invalid cube face: ${e}`);return n}getCubeArrayFaceIndex(e,n){return 6*e+this.getCubeFaceIndex(n)}setTexture1DData(e){if(this._checkReady(),this.texture.props.dimension!=="1d")throw new Error(`${this} is not 1d`);const n=Zp();this._setTextureSubresources(n)}setTexture2DData(e,n=0){if(this._checkReady(),this.texture.props.dimension!=="2d")throw new Error(`${this} is not 2d`);const i=Bi(n,e);this._setTextureSubresources(i)}setTexture3DData(e){if(this.texture.props.dimension!=="3d")throw new Error(`${this} is not 3d`);const n=Jp(e);this._setTextureSubresources(n)}setTextureArrayData(e){if(this.texture.props.dimension!=="2d-array")throw new Error(`${this} is not 2d-array`);const n=Qp(e);this._setTextureSubresources(n)}setTextureCubeData(e){if(this.texture.props.dimension!=="cube")throw new Error(`${this} is not cube`);const n=em(e);this._setTextureSubresources(n)}setTextureCubeArrayData(e){if(this.texture.props.dimension!=="cube-array")throw new Error(`${this} is not cube-array`);const n=tm(e);this._setTextureSubresources(n)}_setTextureSubresources(e){for(const n of e){const{z:i,mipLevel:r}=n;switch(n.type){case"external-image":const{image:s,flipY:o}=n;this.texture.copyExternalImage({image:s,z:i,mipLevel:r,flipY:o});break;case"texture-data":const{data:a,textureFormat:c}=n;if(c&&c!==this.texture.format)throw new Error(`${this} mip level ${r} uses format "${c}" but texture format is "${this.texture.format}"`);this.texture.writeData(a.data,{x:0,y:0,z:i,width:a.width,height:a.height,depthOrArrayLayers:1,mipLevel:r});break;default:throw new Error("Unsupported 2D mip-level payload")}}e.length>0&&this._touch()}_checkReady(){this.isReady||D.warn(`${this} Cannot perform this operation before ready`)}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_touchGeneration(){this.generation++,this._touch()}static defaultProps={...ue.defaultProps,owner:void 0,signal:void 0,dimension:"2d",data:null,mipmaps:!1}}function wM(t){if(!t.data)return[];const e=t.width&&t.height?{width:t.width,height:t.height}:void 0,n="format"in t?t.format:void 0;switch(t.dimension){case"1d":return Zp();case"2d":return Bi(0,t.data,e,n);case"3d":return Jp(t.data);case"2d-array":return Qp(t.data);case"cube":return em(t.data);case"cube-array":return tm(t.data);default:throw new Error(`Unhandled dimension ${t.dimension}`)}}function MM(t,e,n,i){if(e.length===0)return{subresources:e,mipLevels:1,format:i.format,hasExplicitMipChain:!1};const r=new Map;for(const u of e){const f=r.get(u.z)??[];f.push(u),r.set(u.z,f)}const s=e.some(u=>u.mipLevel>0);let o=i.format,a=Number.POSITIVE_INFINITY;const c=[];for(const[u,f]of r){const h=[...f].sort((v,y)=>v.mipLevel-y.mipLevel),d=h[0];if(!d||d.mipLevel!==0)throw new Error(`DynamicTexture: slice ${u} is missing mip level 0`);const p=Xf(t,d);if(p.width!==n.width||p.height!==n.height)throw new Error(`DynamicTexture: slice ${u} base level dimensions ${p.width}x${p.height} do not match expected ${n.width}x${n.height}`);const m=qf(d);if(m){if(o&&o!==m)throw new Error(`DynamicTexture: slice ${u} base level format "${m}" does not match texture format "${o}"`);o=m}const g=t.getMipLevelCount(p.width,p.height);let b=0;for(let v=0;v<h.length;v++){const y=h[v];if(!y||y.mipLevel!==v||v>=g)break;const _=Xf(t,y),x=Math.max(1,p.width>>v),w=Math.max(1,p.height>>v);if(_.width!==x||_.height!==w)break;const T=qf(y);if(T&&(o||(o=T),T!==o))break;b++,c.push(y)}a=Math.min(a,b)}const l=Number.isFinite(a)?Math.max(1,a):1;return{subresources:c.filter(u=>u.mipLevel<l),mipLevels:l,format:o,hasExplicitMipChain:s}}function qf(t){if(t.type==="texture-data")return t.textureFormat??Xp(t.data)}function Xf(t,e){switch(e.type){case"external-image":return t.getExternalImageSize(e.image);case"texture-data":return{width:e.data.width,height:e.data.height};default:throw new Error("Unsupported texture subresource")}}async function oc(t){if(t=await t,Array.isArray(t))return await Promise.all(t.map(oc));if(t&&typeof t=="object"&&t.constructor===Object){const e=t,n=await Promise.all(Object.values(e).map(oc)),i=Object.keys(e),r={};for(let s=0;s<i.length;s++)r[i[s]]=n[s];return r}return t}function Kn(t){return t!==null&&typeof t=="object"&&"resolveTextureBinding"in t&&typeof t.resolveTextureBinding=="function"}function TM(t){return t?.type==="texture"||t?.type==="external-texture"}function nm(t,e,n){const i=yp(t,e,{ignoreWarnings:!0});return TM(i)?i:t.bindings.length===0&&n?.fallbackGroup!==void 0?{type:"texture",name:e,group:n.fallbackGroup,location:0}:null}function Yf(t,e,n){for(const[i,r]of Object.entries(e)){if(!r)continue;if(!r.format)throw new Error(`${t} GPUVector "${i}" requires a format`);const s=n.find(f=>f.name===i);if(!s)throw new Error(`${t} GPUVector "${i}" requires a Model buffer layout`);const o=s.attributes??[];if(o.length>1)throw new Error(`${t} GPUVector "${i}" does not support interleaved layouts`);const a=o[0],c=s.format??a?.format,l=im(t,i,r.format),u=s.byteStride??l.byteLength;if(c!==r.format||u!==r.byteStride||r.rowByteLength!==l.byteLength)throw new Error(`${t} GPUVector "${i}" must match its Model buffer layout`)}}function Zf(t,e){const n=Object.entries(e).filter(o=>o[1]!==void 0);if(n.length===0)return[];const[i,r]=n[0];for(const[o,a]of n){if(!a.format)throw new Error(`${t} GPUVector "${o}" requires a format`);if(im(t,o,a.format),a.length!==r.length)throw new Error(`${t} GPUVector "${o}" rows must match "${i}" rows`);if(a.data.length!==r.data.length)throw new Error(`${t} GPUVector chunk counts must align`)}let s=0;return r.data.map((o,a)=>{const c={};for(const[u,f]of n){const h=f.data[a];if(!h||h.length!==o.length)throw new Error(`${t} GPUVector chunk ${a} row counts must align`);if(h.format!==f.format||h.byteStride!==f.byteStride||h.rowByteLength!==f.rowByteLength)throw new Error(`${t} GPUVector "${u}" chunk layout must be stable`);c[u]=h}const l={batchIndex:a,rowIndexOffset:s,rowCount:o.length,data:c};return s+=o.length,l})}function im(t,e,n){if(n.includes("<"))throw new Error(`${t} GPUVector "${e}" requires a fixed-width scalar format`);return It.getVertexFormatInfo(n)}function lr(t){let e;for(const n of Object.values(t)){if(!n||"isConstant"in n)continue;let i=0;for(const r of n.data)i+=r.length;if($(i===n.length),e){$(n.length===e.length&&n.data.length===e.data.length);for(let r=0;r<n.data.length;r++)$(n.data[r].length===e.data[r].length)}else e=n}}function AM(t,e,n,i,r,s){const o=e.inputs,a=n.inputs,c=e.sourceLayouts,l=n.sourceLayouts,u=e.layouts,f=n.layouts,h=n.stepMode,d=e.batchCount,p=n.batchCount,m=Array.from({length:d},(w,T)=>e.getBatch(T)),g=Array.from({length:p},(w,T)=>n.getBatch(T)),b=Jf(m),v=Jf(g),y=t.vertexCount,_=t.instanceCount;let x=!0;try{const w=t.isInstanced&&n.vertexCount===void 0,T=w?d*p:Math.max(d,p);if(d===0||p===0)return!0;for(let C=0;C<T;C++){const L=w?Math.floor(C/p):Math.min(C,d-1),P=w?C%p:Math.min(C,p-1);e.setInputs(m[L],u,"vertex"),n.setInputs(g[P],f,h),i();const N=e.rowCount!==void 0?b[L]:n.vertexCount!==void 0?v[P]:0;s==="vertex"&&t.setVertexCount(Math.max(0,Math.min(e.rowCount??n.vertexCount??y,y-N))),s==="instance"&&n.instanceCount!==void 0&&t.setInstanceCount(Math.max(0,Math.min(n.instanceCount,_-v[P]))),!(!t.indexBuffer&&t.vertexCount===0||t.isInstanced&&t.instanceCount===0)&&(x=r()&&x)}}finally{e.setInputs(o,c,"vertex"),n.setInputs(a,l,h),i(),t.setVertexCount(y),t.setInstanceCount(_)}return x}function Jf(t){let e=0;return t.map(n=>{const i=e;for(const r of Object.values(n))if(r&&"data"in r){e+=r.length;break}return i})}class CM{attributes={};attributeChunks={};bindings={};attributeSources;bindingSources;constructor(e){this.attributeSources=Object.entries(e.attributes??{}),this.bindingSources=Object.entries(e.bindings??{})}updateAttributes(e){let n;for(const[i,r]of this.attributeSources){const s=typeof r=="function"?r():r;$(!s.destroyed);const o=this.attributeChunks[i];let a=this.attributes[i]!==s||o?.length!==s.data.length;for(let c=0;c<s.data.length;c++){const l=s.data[c];a||=o?.[c]!==l;const u=l.buffer instanceof H?l.buffer:l.buffer.buffer;$(!l.destroyed&&!u.destroyed&&u.device===e.device&&u.usage&H.VERTEX)}a&&(n??={...this.attributes},n[i]=s)}if(n){e.setAttributeVectors(n),this.attributes=n;for(const[i,r]of Object.entries(n))this.attributeChunks[i]=r.data.slice()}}updateBindings(e){for(const[n,i]of this.bindingSources){const r=typeof i=="function"?i():i;$(!r.destroyed),"data"in r&&$(r.data.length===1);const s="data"in r?r.data[0]:r;if($(!s.destroyed),this.bindings[n]!==s){const o=e.pipeline.shaderLayout.bindings?.find(a=>a.name===n);$(o),e.setBindings({[n]:IM(e.device,s,o)}),this.bindings[n]=s}}}}function IM(t,e,n){const{type:i}=n,r=i==="texture"||i==="storage"&&"format"in n;if(e instanceof ue||e instanceof Li){const m=e instanceof ue?e:e.texture;return $(r),$(m.device===t&&!m.destroyed),$(m.props.usage&(i==="texture"?ue.SAMPLE:ue.STORAGE)),e instanceof ue?e.view:e}const s=e,{buffer:o,byteOffset:a,length:c,byteStride:l,rowByteLength:u}=s,f=o instanceof H?o:o.buffer,h=c*l;$(!s.destroyed&&f.device===t&&!f.destroyed),$(l===u&&h>0&&h%4===0&&a>=0&&a+h<=f.byteLength);const d=i==="uniform";$(!r&&(d||i==="storage"||i==="read-only-storage"));const p=d?t.limits.minUniformBufferOffsetAlignment:t.limits.minStorageBufferOffsetAlignment;return $(!p||a%p===0),$(f.usage&(d?H.UNIFORM:H.STORAGE)),o instanceof H&&a===0&&h===o.byteLength?o:{buffer:o,offset:a,size:h}}class Qf extends dt{device;id;inputs={};sourceLayouts;stepMode="vertex";claimedNames=new Set;layouts=[];buffers={};byteOffsets={};constants={};rowCount;vertexCount;instanceCount;constantBuffers={};constructor(e,n,i){super(i),this.device=e,this.id=n}setInputs(e,n,i,r=!0){if(r)lr(e);else for(const l of Object.values(e))l&&!tt(l)&&$(l.data.length===1);this.claimedNames.clear(),this.inputs=e,this.sourceLayouts=n,this.stepMode=i,this.rowCount=void 0,this.vertexCount=void 0,this.instanceCount=void 0;const s=n??Object.entries(e).flatMap(([l,u])=>u&&!tt(u)&&u.bufferLayout?[{...u.bufferLayout,name:l}]:[]),o=Object.entries(e).flatMap(([l,u])=>{if(!u||s.some(d=>d.name===l||d.attributes?.some(p=>p.attribute===l)))return[];$(u.format);const f=u.format,h=tt(u)?0:u.byteStride;return[{name:l,stepMode:i,byteStride:h,attributes:[{attribute:l,format:f,byteOffset:0}]}]}),a=[...s,...LM(e,o)];for(const[l,u]of Object.entries(e))if(u){if(!tt(u)&&!Array.isArray(u.data))throw new TypeError(`Expected a GPU vector or constant for ${l}`);!tt(u)&&r&&((a.find(d=>d.name===l||d.attributes?.some(p=>p.attribute===l))?.stepMode??i)==="instance"?($(this.instanceCount===void 0||this.instanceCount===u.length),this.instanceCount=u.length):($(this.vertexCount===void 0||this.vertexCount===u.length),this.vertexCount=u.length),this.rowCount=i==="instance"?this.instanceCount:this.vertexCount),this.claimedNames.add(l)}this.layouts=a.flatMap(l=>{const u=e[l.name],f=l.attributes??(l.format?[{attribute:l.name,format:l.format,byteOffset:0}]:[]),h=f.filter(p=>tt(e[p.attribute])),d={...l,stepMode:l.stepMode??i};return this.device.type!=="webgpu"||u&&!tt(u)&&u.bufferLayout||!h.length||h.length===f.length?[{...d,byteStride:h.length===f.length&&h.length?0:d.byteStride}]:[{...d,attributes:f.filter(p=>!tt(e[p.attribute]))},{...d,name:`${l.name}-constants`,byteStride:0,attributes:h}]}),this.buffers={},this.byteOffsets={},this.constants={};const c=new Set;for(const l of this.layouts){this.claimedNames.add(l.name);const u=l.attributes??(l.format?[{attribute:l.name,format:l.format,byteOffset:0}]:[]);for(const d of u)this.claimedNames.add(d.attribute);const f=e[l.name];if(f&&!tt(f)){const d=f.bufferLayout||!f.format?0:(u.find(p=>p.attribute===l.name)??u[0])?.byteOffset??0;this.bindVector(l.name,f,d)}let h=0;for(const d of u){const p=e[d.attribute]??(d.attribute===l.name?e[l.name]:void 0);p&&($(p.format===void 0||p.format===d.format),tt(p)?(this.constants[d.attribute]=EM(p),h=Math.max(h,(d.byteOffset??0)+p.byteLength)):this.buffers[l.name]||this.bindVector(l.name,p,d.byteOffset??0))}if(this.device.type==="webgpu"&&h&&!this.buffers[l.name]){const d=new Uint8Array(Math.ceil(h/4)*4);for(const m of u){const g=e[m.attribute];tt(g)&&d.set(new Uint8Array(g.value.buffer,g.value.byteOffset,g.byteLength),m.byteOffset??0)}let p=this.constantBuffers[l.name];if(!p||p.byteLength<d.byteLength){const m=p;p=this.adopt(this.device.createBuffer({id:`${this.id}-${l.name}-constant`,byteLength:d.byteLength,usage:H.VERTEX|H.COPY_DST|H.COPY_SRC})),this.constantBuffers[l.name]=p,m&&this.destroyResourceIfOwned(m)}p.write(d),this.buffers[l.name]=p,c.add(l.name)}}for(const[l,u]of Object.entries(this.constantBuffers))c.has(l)||(this.destroyResourceIfOwned(u),delete this.constantBuffers[l])}get batchCount(){const e=Object.values(this.inputs).find(n=>n&&!tt(n));return e&&!tt(e)?e.data.length:1}getBatch(e){return Object.fromEntries(Object.entries(this.inputs).map(([n,i])=>{if(!i||tt(i))return[n,i];const r=i.data[e];return[n,{...i,length:r?.length??0,data:r?[r]:[]}]}))}onDestroy(){this.constantBuffers={}}bindVector(e,n,i){const r=n.data[0];if(!r)return;const s=r.byteOffset-i;$(s>=0),this.buffers[e]=r.buffer,this.byteOffsets[e]=s}}function tt(t){return!!(t&&"isConstant"in t&&t.isConstant)}function EM(t){const e=It.getVertexFormatInfo(t.format);if(t.format==="snorm10-10-10-2"){const i=t.value[0];return new Float32Array([Math.max(-1,(i<<22>>22)/511),Math.max(-1,(i<<12>>22)/511),Math.max(-1,(i<<2>>22)/511),Math.max(-1,i>>30)])}if(t.format==="unorm10-10-10-2"){const i=t.value[0];return new Float32Array([(i&1023)/1023,(i>>>10&1023)/1023,(i>>>20&1023)/1023,(i>>>30)/3])}const n=Array.from(t.value);if(t.format==="unorm8x4-bgra"&&([n[0],n[2]]=[n[2],n[0]]),e.normalized){const i=t.value.BYTES_PER_ELEMENT*8,r=2**i-1;return new Float32Array(n.map(s=>e.signed?(s+2**(i-1))/r*2-1:s/r))}return e.integer?e.signed?new Int32Array(n):new Uint32Array(n):new Float32Array(n)}function LM(t,e){const n=[];let i,r=0;const s=[...e].sort((o,a)=>{const c=t[o.name],l=t[a.name];return(c&&!tt(c)?c.data[0]?.byteOffset??0:0)-(l&&!tt(l)?l.data[0]?.byteOffset??0:0)});for(const o of s){const a=t[o.name],c=o.attributes[0];if(tt(a)){i||(i={...o,attributes:[]},n.push(i));const u=Math.min(4,a.byteLength);r=Math.ceil(r/u)*u,i.attributes.push({...c,byteOffset:r}),r+=a.byteLength;continue}const l=n.find(u=>{const f=t[u.name];if(!f||tt(f)||!f.data.length||!a.data.length)return!1;const h=a.data[0].byteOffset-f.data[0].byteOffset;return u.stepMode===o.stepMode&&u.byteStride===o.byteStride&&h>=0&&h+a.rowByteLength<=a.byteStride&&a.data.every((d,p)=>{const m=f.data[p];return d.buffer===m.buffer&&d.byteStride===m.byteStride&&d.byteOffset-m.byteOffset===h})});if(l){const u=t[l.name];l.attributes.push({...c,byteOffset:a.data[0].byteOffset-u.data[0].byteOffset})}else n.push({...o,attributes:[...o.attributes]})}return n}function RM(t){return(Array.isArray(t)?t.length===0||typeof t[0]=="number":ArrayBuffer.isView(t)&&!(t instanceof DataView))||typeof t=="number"||typeof t=="boolean"}function PM(t,e={}){const n={bindings:{},uniforms:{}};return Object.keys(t).forEach(i=>{const r=t[i];Object.prototype.hasOwnProperty.call(e,i)||RM(r)?n.uniforms[i]=r:n.bindings[i]=r}),n}class xl{options={disableWarnings:!1};modules;moduleUniforms;moduleBindings;directBindings={};constructor(e,n){Object.assign(this.options,n);const i=Ti(Object.values(e).filter(NM));for(const r of i)e[r.name]=r;D.log(1,"Creating ShaderInputs with modules",Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(const[r,s]of Object.entries(e))s&&(this._addModule(s),s.name&&r!==s.name&&!this.options.disableWarnings&&D.warn(`Module name: ${r} vs ${s.name}`)())}destroy(){}setProps(e){e.bindings&&Object.assign(this.directBindings,e.bindings);for(const n of Object.keys(e)){if(n==="bindings")continue;const i=n,r=e[i]||{},s=this.modules[i];if(!s)this.options.disableWarnings||D.warn(`Module ${n} not found`)();else{const o=this.moduleUniforms[i],a=this.moduleBindings[i],c=s.getUniforms?.(r,o)||r,{uniforms:l,bindings:u}=PM(c,s.uniformTypes);this.moduleUniforms[i]=eh(o,l,s.uniformTypes),this.moduleBindings[i]={...a,...u}}}}getModules(){return Object.values(this.modules)}addModules(e){const n=Ti(e);for(const i of n){const r=i.name;this.modules[r]||(this.modules[r]=i,this._addModule(i))}}getUniformValues(){return this.moduleUniforms}getBindingValues(){const e={};for(const n of Object.values(this.moduleBindings))Object.assign(e,n);return Object.assign(e,this.directBindings),e}getModuleBindingValues(e){const n=this.moduleBindings[e];return n?{...n}:{}}getDebugTable(){const e={};for(const[n,i]of Object.entries(this.moduleUniforms))for(const[r,s]of Object.entries(i))e[`${n}.${r}`]={type:this.modules[n].uniformTypes?.[r],value:String(s)};return e}_addModule(e){const n=e.name;this.moduleUniforms[n]=eh({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[n]={}}}function eh(t={},e={},n={}){const i={...t};for(const[r,s]of Object.entries(e))s!==void 0&&(i[r]=ac(t[r],s,n[r]));return i}function ac(t,e,n){if(!n||typeof n=="string")return dr(e);if(Array.isArray(n)){if(cc(e)||!Array.isArray(e))return dr(e);const o=Array.isArray(t)&&!cc(t)?[...t]:[],a=o.slice();for(let c=0;c<e.length;c++){const l=e[c];l!==void 0&&(a[c]=ac(o[c],l,n[0]))}return a}if(!lc(e))return dr(e);const i=n,r=lc(t)?t:{},s={...r};for(const[o,a]of Object.entries(e))a!==void 0&&(s[o]=ac(r[o],a,i[o]));return s}function dr(t){return ArrayBuffer.isView(t)?Array.prototype.slice.call(t):Array.isArray(t)?cc(t)?t.slice():t.map(n=>n===void 0?void 0:dr(n)):lc(t)?Object.fromEntries(Object.entries(t).map(([e,n])=>[e,n===void 0?void 0:dr(n)])):t}function cc(t){return ArrayBuffer.isView(t)||Array.isArray(t)&&(t.length===0||typeof t[0]=="number")}function lc(t){return!!t&&typeof t=="object"&&!Array.isArray(t)&&!ArrayBuffer.isView(t)}function NM(t){return!!t?.dependencies}const Xt=2,BM=1e4,ha="render pipeline initialization failed",OM=["stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8"];class gi extends dt{static async createAsync(e,n){const i=!An.getAsyncCompilation(e),r=i?An.beginAsyncCompilation(e):An.getAsyncCompilation(e);let s;try{s=new this(e,n)}finally{i&&An.endAsyncCompilation(e,r)}try{return i?await Promise.all(r):await s._pipelineInitialization,s}catch(o){throw s.destroy(),o}}static defaultProps={...kt.defaultProps,inferDrawCount:"no",enforceMatchingVectorLengths:!0,geometry:null,attributeVectors:void 0,graphOutputs:void 0,source:void 0,sourceLanguage:void 0,vs:null,fs:null,id:"unnamed",handle:void 0,userData:{},defines:{},modules:[],plugins:[],indexBuffer:null,indexCount:void 0,firstVertex:0,firstIndex:0,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:void 0,debugShaders:void 0,disableWarnings:void 0};device;id;source;vs;fs;pipelineFactory;shaderFactory;userData={};parameters;_drawPipelineOverrides;topology;bufferLayout;isInstanced=void 0;instanceCount=0;vertexCount;indexCount;firstVertex;firstIndex;indexBuffer=null;bufferAttributes={};constantAttributes={};bindings={};vertexArray;transformFeedback=null;pipeline;shaderInputs;_uniformStore;_attributeInfos={};props;batchUniformBuffer;graphBindings;geometryVectorBindings;attributeVectorBindings;explicitBufferLayout=[];constructorDrawCounts;constructorDrawOffsets;drawingVectorBatches=!1;indexVector=null;currentAttributes={};currentAttributeByteOffsets={};_dynamicIndexBufferSource=null;_dynamicAttributeBufferSources={};_colorAttachmentFormats;_depthStencilAttachmentFormat;_pipelineNeedsUpdate="newly created";_pipelineRequest=0;_installedPipelineRequest=0;_needsRedraw="initializing";_drawBlockedReason=!1;_vertexCountSet=!1;_lastDrawTimestamp=-1;_bindingTable=[];_pipelineInitialization;get[Symbol.toStringTag](){return"Model"}toString(){return`Model(${this.id})`}constructor(e,n){super(),this.constructorDrawOffsets={firstVertex:n.firstVertex,firstIndex:n.firstIndex};const i=this.constructor.defaultProps;this.constructorDrawCounts={vertexCount:n.vertexCount??(i.vertexCount||void 0),instanceCount:n.instanceCount??(i.instanceCount||void 0)};const r=i.shaderAssembler,s=Object.hasOwn(n,"vertexCount");this.props={...i,...n,shaderAssembler:n.shaderAssembler??(r&&da(r,e.info.shadingLanguage)?r:e.info.shadingLanguage==="wgsl"?new Ys:new vw)},this._vertexCountSet=s,n=this.props,this.id=n.id||bo("model"),this.device=e,Object.assign(this.userData,n.userData),this.vertexCount=this.props.vertexCount,this.indexCount=this.props.indexCount,this.firstVertex=this.props.firstVertex,this.firstIndex=this.props.firstIndex,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,this._colorAttachmentFormats=this.props.colorAttachmentFormats,this.isInstanced=n.isInstanced??(n.instanceCount?!0:void 0),this.explicitBufferLayout=this.bufferLayout,this.geometryVectorBindings=new Qf(e,`${this.id}-geometry`,{owner:this}),this.attributeVectorBindings=new Qf(e,`${this.id}-attributes`,{owner:this});try{this._initializeProps(n);const o=yM(e),a=kx(this.props.plugins,o.shaderLanguage),c=$x(this.props.modules,a.modules),l=Object.fromEntries(c.map(m=>[m.name,m])),u=n.shaderInputs||new xl(l,{disableWarnings:this.props.disableWarnings});n.shaderInputs&&a.modules.length>0&&u.addModules(a.modules),this.setShaderInputs(u);const f=aM(this.props.modules,u.getModules()),h={...a.defines,...this.props.defines};if(this.device.type==="webgl"&&(this.props._uniformBlockLayouts=oM(f)),this.props.shaderLayout=Kf(this.props.shaderLayout,f)||null,this.device.type==="webgpu"&&this.props.source){const m=this.props.shaderAssembler;$(da(m,"wgsl"));const{source:g,getUniforms:b,bindingTable:v,entryPoints:y={},shaderLayout:_}=m.assembleWGSLShader({platformInfo:o,...this.props,modules:f,defines:h,pluginInjectionTargets:a.injectionTargets,pluginInjections:a.injections,pluginVertexInputs:a.vertexInputs,pluginInterStageVariables:a.interStageVariables});this.source=g,this.props.vertexEntryPoint=y.vertex||this.props.vertexEntryPoint,this.props.fragmentEntryPoint=y.fragment||this.props.fragmentEntryPoint,this._getModuleUniforms=b,this._bindingTable=v;const x=_??e.getShaderLayout?.(this.source),w=FM(x,a.vertexInputs),T=sM(this.props.shaderLayout,w,Object.keys(a.vertexInputs));this.props.shaderLayout=Kf(T||null,f)||null}else{const m=this.props.shaderAssembler;$(da(m,"glsl"));const{vs:g,fs:b,getUniforms:v}=m.assembleGLSLShaderPair({platformInfo:o,...this.props,modules:f,defines:h,pluginInjectionTargets:a.injectionTargets,pluginInjections:a.injections,pluginVertexInputs:a.vertexInputs,pluginInterStageVariables:a.interStageVariables});this.vs=g,this.fs=b,this._getModuleUniforms=v,this._bindingTable=[]}this.pipelineFactory=n.pipelineFactory||An.getDefaultPipelineFactory(this.device),this.shaderFactory=n.shaderFactory||Yc.getDefaultShaderFactory(this.device);const p=An.getAsyncCompilation(this.device);p?(this._pipelineInitialization=this._initializePipelineAsync(n),p.push(this._pipelineInitialization)):(this.pipeline=this._updatePipeline(),this._initializePipelineResources(n))}catch(o){try{gi.prototype.destroy.call(this)}finally{throw o}}}_initializeProps(e){if(e.geometry&&this.setGeometry(e.geometry),e.attributeVectors&&this.setAttributeVectors(e.attributeVectors),e.graphOutputs){$(!e.graphOutputs.attributes||!e.attributeVectors);for(const n of Object.keys(e.graphOutputs.attributes??{}))$(!e.attributes?.[n]&&!e.constantAttributes?.[n]);for(const n of Object.keys(e.graphOutputs.bindings??{}))$(!e.bindings?.[n]);this.graphBindings=new CM(e.graphOutputs),this.graphBindings.updateAttributes(this)}}_usesManagedUniformBuffer(e){return!0}async _initializePipelineAsync(e){if(await this._updatePipelineAsync(),this.destroyed)throw new Error("Model destroyed during pipeline initialization");this._initializePipelineResources(e)}_initializeAttributes(){this.applyVectorAttributes(),this.indexVector&&this.bindIndexVector()}_initializePipelineResources(e){this.vertexArray=this.adopt(this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout})),this._initializeAttributes(),e.indexBuffer&&this.setIndexBuffer(e.indexBuffer),e.indexCount!==void 0&&this.setIndexCount(e.indexCount),this.constructorDrawOffsets.firstVertex!==void 0&&(this.firstVertex=this.constructorDrawOffsets.firstVertex),this.constructorDrawOffsets.firstIndex!==void 0&&(this.firstIndex=this.constructorDrawOffsets.firstIndex),e.isInstanced!==void 0&&(this.isInstanced=e.isInstanced),this.constructorDrawCounts.instanceCount!==void 0&&this.setInstanceCount(this.constructorDrawCounts.instanceCount),this.constructorDrawCounts.vertexCount!==void 0&&this.setVertexCount(this.constructorDrawCounts.vertexCount),e.attributes&&this.setAttributes(e.attributes),e.constantAttributes&&this.setConstantAttributes(e.constantAttributes),e.bindings&&this.applyBindings(e.bindings),this.graphBindings?.updateBindings(this),e.transformFeedback&&(this.transformFeedback=e.transformFeedback)}onBeforeDestroy(){this.pipeline&&(this.pipelineFactory.release(this.pipeline),this._releasePipelineShaders(this.pipeline.vs,this.pipeline.fs??null))}needsRedraw(){this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp&&this.setNeedsRedraw("contents of bound textures or buffers updated");const e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||=e}getBindingDebugTable(){return this._bindingTable}predraw(e){this._syncDynamicBuffers(),this.updateShaderInputs(e),this.pipeline=this._updatePipeline()}draw(e,n){return n?this._withDrawParameters(e,n,()=>this._draw(e)):this._draw(e)}_withDrawParameters(e,{pipelineParameters:n,renderPassParameters:i},r){const s=this._drawPipelineOverrides,o=i&&e.getParameters();try{return n&&(this._drawPipelineOverrides=s?{...s,...n}:n),i&&e.setParameters(i),r()}finally{this._drawPipelineOverrides=s,o&&e.setParameters(o)}}drawIndirect(e,n,i=0,r){return $(this.device.type==="webgpu"&&(n.usage&H.INDIRECT)!==0),r?this._withDrawParameters(e,r,()=>this._draw(e,n,i)):this._draw(e,n,i)}_draw(e,n,i=0){if(this.graphBindings&&!this.drawingVectorBatches&&(this.graphBindings.updateAttributes(this),this.graphBindings.updateBindings(this)),this.indexVector?.length===0)return this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1,!0;if(!this.drawingVectorBatches&&(this.geometryVectorBindings.batchCount!==1||this.attributeVectorBindings.batchCount!==1))return n&&$(this.geometryVectorBindings.batchCount<=1&&this.attributeVectorBindings.batchCount<=1),this.drawVectorGroups(e);if(this._drawBlockedReason&&!this._pipelineNeedsUpdate)return D.info(Xt,`>>> DRAWING ABORTED ${this.id}: ${this._drawBlockedReason}`)(),!1;const r=this._areBindingsLoading();if(r)return D.info(Xt,`>>> DRAWING ABORTED ${this.id}: ${r} not loaded`)(),!1;this._syncAttachmentFormats(e);try{e.pushDebugGroup(`${this}.predraw(${e})`),this.device.type==="webgpu"?(this.updateShaderInputs(),this._syncDynamicBuffers(),this.pipeline=this._updatePipeline()):this.predraw(this.device.commandEncoder)}finally{e.popDebugGroup()}let s,o=this.pipeline.isErrored,a;try{e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),o=this.pipeline.isErrored;const c=this._drawPipelineOverrides?{...this._getDrawParameters(),...this._drawPipelineOverrides}:this._getDrawParameters();!o&&this.device.type==="webgpu"&&this._drawPipelineOverrides&&(a=this.pipelineFactory.createRenderPipeline({...this.pipeline.props,parameters:this._getPipelineParameters(c)}));const l=a??this.pipeline;if(l.isErrored)D.info(Xt,`>>> DRAWING ABORTED ${this.id}: ${ha}`)(),s=!1;else{const u=this.vertexArray.getDrawValidationError();if(u)D.info(Xt,`>>> DRAWING ABORTED ${this.id}: ${u}`)(),this._drawBlockedReason=u,s=!1;else{const f=this._getCurrentShaderLayout(),h=this._getBindings(f),d=this._getBindGroups(f,h),{indexBuffer:p}=this.vertexArray,m=p?this.indexCount??(this._vertexCountSet?this.vertexCount:p.byteLength/(p.indexType==="uint32"?4:2)):void 0;e.setPipeline(l),e.setBindings(d,{_bindGroupCacheKeys:this._getBindGroupCacheKeys()}),e.setVertexArray(this.vertexArray),n?(p?e.drawIndexedIndirect(n,i):e.drawIndirect(n,i),s=!0):s=this.isInstanced===!0&&this.instanceCount===0?!0:e.draw({isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.isInstanced?this.instanceCount:void 0,indexCount:m,firstVertex:this.firstVertex,firstIndex:this.firstIndex,transformFeedback:this.transformFeedback||void 0,uniforms:this.props.uniforms,parameters:c,topology:this.topology})}}}finally{e.popDebugGroup(),this._logDrawCallEnd(),a&&this.pipelineFactory.release(a)}return this._logFramebuffer(e),s?(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1):o?(this._needsRedraw=ha,this._drawBlockedReason=ha):this._drawBlockedReason?this._needsRedraw=this._drawBlockedReason:this._needsRedraw="waiting for resource initialization",s}setGeometry(e){e&&this.setTopology(e.topology),this.setGeometryVectors(e?.attributes??{},e?.bufferLayout),this.setIndexVector(e?.indices??null),e?.vertexCount!==void 0&&this.setVertexCount(e.vertexCount)}setGeometryVectors(e,n){n??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.geometryVectorBindings.sourceLayouts),this.validateVectorLengthPolicy(),this.props.enforceMatchingVectorLengths&&lr(e),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||this.attributeVectorBindings.vertexCount!==void 0)&&lr([...Object.values(e),...Object.values(this.attributeVectorBindings.inputs)]),this.geometryVectorBindings.setInputs(e,n,"vertex",this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.geometryVectorBindings),this.syncVectorBindings();const i=this.geometryVectorBindings.rowCount;$(i===void 0||this.attributeVectorBindings.vertexCount===void 0||i===this.attributeVectorBindings.vertexCount),this.props.inferDrawCount==="vertex"&&this.setVertexCount(i??this.attributeVectorBindings.vertexCount??0)}setAttributeVectors(e,n){n??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.attributeVectorBindings.sourceLayouts),this.isInstanced===void 0&&(n?.some(s=>s.stepMode==="instance")||Object.values(e).some(s=>s&&"data"in s&&s.bufferLayout?.stepMode==="instance"))&&(this.isInstanced=!0);const i=!this.isInstanced||Object.entries(e).some(([s,o])=>o&&"data"in o&&(n?.find(a=>a.name===s||a.attributes?.some(c=>c.attribute===s))?.stepMode??o.bufferLayout?.stepMode)==="vertex");this.validateVectorLengthPolicy(),i&&this.props.enforceMatchingVectorLengths&&lr([...Object.values(this.geometryVectorBindings.inputs),...Object.values(e)]),this.attributeVectorBindings.setInputs(e,n,this.isInstanced?"instance":"vertex",this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.attributeVectorBindings),this.syncVectorBindings(),this.props.inferDrawCount==="instance"&&this.attributeVectorBindings.instanceCount!==void 0&&this.setInstanceCount(this.attributeVectorBindings.instanceCount);const r=this.attributeVectorBindings.vertexCount;if(r!==void 0&&this.props.inferDrawCount==="vertex"){const s=this.geometryVectorBindings.rowCount;$(s===void 0||s===r),s===void 0&&this.setVertexCount(r)}}setGPUAttributes(e,n){this.setAttributeVectors(e,n)}setIndexVector(e){e&&($(e.format==="uint8"||e.format==="uint16"||e.format==="uint32"),$(e.data.length<=1),$(e.byteStride===(e.format==="uint32"?4:e.format==="uint16"?2:1))),this.indexVector=e,this.vertexArray&&this.bindIndexVector()}bindIndexVector(){const e=this.indexVector,n=e?.data[0];if(n&&this.indexVector){const i=n.buffer instanceof xt?n.buffer.buffer:n.buffer;$(i.indexType===this.indexVector.format&&n.byteOffset%this.indexVector.byteStride===0)}this.indexVector=null,this.setIndexBuffer(n?.buffer??null),this.indexVector=e,this.indexCount=e?.length,this.setDrawOffsets({firstVertex:n?.byteOffset??0,firstIndex:n?n.byteOffset/this.indexVector.byteStride:0})}claimVectorLayouts(e){this.explicitBufferLayout=this.explicitBufferLayout.filter(n=>!e.claimedNames.has(n.name)&&!n.attributes?.some(i=>e.claimedNames.has(i.attribute)))}getExplicitVectorLayouts(e,n=this.explicitBufferLayout){const i=new Set(Object.keys(e)),r=n.filter(s=>i.has(s.name)||s.attributes?.some(o=>i.has(o.attribute)));return r.length?r:void 0}getVectorBufferLayout(){const e=[this.geometryVectorBindings,this.attributeVectorBindings];return[...this.explicitBufferLayout.filter(i=>!e.some(r=>r.claimedNames.has(i.name)||i.attributes?.some(s=>r.claimedNames.has(s.attribute)))),...this.geometryVectorBindings.layouts,...this.attributeVectorBindings.layouts]}syncVectorBindings(){const e=this.getVectorBufferLayout();this.vertexArray?(this.applyBufferLayout(e),this.applyVectorAttributes()):this.bufferLayout=e}applyVectorAttributes(){const e=new Set(this.bufferLayout.map(n=>n.name));for(const n of Object.keys(this.currentAttributes))e.has(n)||delete this.currentAttributes[n];this.setAttributes({...this.currentAttributes,...this.geometryVectorBindings.buffers,...this.attributeVectorBindings.buffers},{byteOffsets:{...this.currentAttributeByteOffsets,...this.geometryVectorBindings.byteOffsets,...this.attributeVectorBindings.byteOffsets},disableWarnings:!0}),this.device.type==="webgl"&&this.setConstantAttributes({...this.geometryVectorBindings.constants,...this.attributeVectorBindings.constants})}setGPUVectors(e,n){const i=Zf(this.id,e);$(i.length<=1),Yf(this.id,e,this.bufferLayout),i[0]&&this.setGPUData(i[0].data),this.setBatchDrawCount(i[0]?.rowCount??0,n?.count)}drawVectorGroups(e){const n=this.drawingVectorBatches,i=this._vertexCountSet;this.drawingVectorBatches=!0;try{const r=AM(this,this.geometryVectorBindings,this.attributeVectorBindings,()=>this.syncVectorBindings(),()=>gi.prototype.draw.call(this,e),this.props.inferDrawCount);return r&&(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1),r}finally{this._vertexCountSet=i,this.drawingVectorBatches=n}}drawBatches(e,n,i){return i?this._withDrawParameters(e,i,()=>this.drawExplicitBatches(e,n)):this.drawExplicitBatches(e,n)}drawExplicitBatches(e,{vectors:n,onBatch:i}){const r=Zf(this.id,n);Yf(this.id,n,this.bufferLayout);for(const m of Object.keys(n))$(!n[m]||this.currentAttributes[m]);const s={...this.currentAttributes},o={...this.currentAttributeByteOffsets},a={...this.bindings},c=this.instanceCount,l=this.vertexCount,u=this.isInstanced,f=this._vertexCountSet,h=this.drawingVectorBatches,d=this.device.type==="webgpu"&&r.length?new Ya(this.device,this.shaderInputs.modules):void 0;if(d&&this._uniformStore.uniformBuffers.size){this.batchUniformBuffer??=new Yw(this.device,{owner:this});let m=0;for(const g of this._uniformStore.uniformBuffers.keys())m+=this.batchUniformBuffer.getAlignedByteLength(d.getUniformBufferData(g).byteLength);this.batchUniformBuffer.prepare(m*r.length)}this.drawingVectorBatches=!0;let p=!0;try{for(const m of r){this.setGPUData(m.data),this.setBatchDrawCount(m.rowCount),i?.(m);const g={};try{if(d){d.setUniforms(this.shaderInputs.getUniformValues());for(const[b,v]of this._uniformStore.uniformBuffers){const y=`${b}Uniforms`;this.bindings[y]===v&&(g[y]=v,this.applyBindings({[y]:this.batchUniformBuffer.write(d.getUniformBufferData(b))}))}}p=gi.prototype.draw.call(this,e)&&p}finally{this.applyBindings(g)}}}finally{d?.destroy(),this.setAttributes(s,{byteOffsets:o});for(const m of Object.keys(this.bindings))m in a||delete this.bindings[m];this.applyBindings(a),this.setInstanceCount(c),this.setVertexCount(l),this.isInstanced=u,this._vertexCountSet=f,this.drawingVectorBatches=h}return p}setGPUData(e){this.setAttributes(Object.fromEntries(Object.entries(e).map(([n,i])=>[n,i.buffer])),{byteOffsets:Object.fromEntries(Object.entries(e).map(([n,i])=>{const r=this.bufferLayout.find(o=>o.name===n),s=i.byteOffset-(r?.attributes?.[0]?.byteOffset??0);return $(s>=0),[n,s]}))})}validateVectorLengthPolicy(){$(this.props.enforceMatchingVectorLengths!==!1||this.props.inferDrawCount==="no")}setBatchDrawCount(e,n=this.props.inferDrawCount==="no"?"none":this.props.inferDrawCount){n==="instance"?this.setInstanceCount(e):n==="vertex"&&this.setVertexCount(e)}setTopology(e){e!==this.topology&&(this.topology=e,this._setPipelineNeedsUpdate("topology"))}setBufferLayout(e){this.explicitBufferLayout=e;const n=this.geometryVectorBindings,i=this.attributeVectorBindings,r=this.getExplicitVectorLayouts(n.inputs)??n.sourceLayouts,s=this.getExplicitVectorLayouts(i.inputs)??i.sourceLayouts;n.setInputs(n.inputs,r,"vertex",this.props.enforceMatchingVectorLengths),i.setInputs(i.inputs,s,this.isInstanced?"instance":"vertex",this.props.enforceMatchingVectorLengths),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||i.vertexCount!==void 0)&&lr([...Object.values(n.inputs),...Object.values(i.inputs)]),this.claimVectorLayouts(n),this.claimVectorLayouts(i),this.applyBufferLayout(this.getVectorBufferLayout())}applyBufferLayout(e){if(e=Wf(this.pipeline.shaderLayout,e),hr(e,this.bufferLayout,-1))return;this.bufferLayout=e,this._setPipelineNeedsUpdate("bufferLayout"),this.pipeline=this._updatePipeline();const n=this.vertexArray;this.vertexArray=this.adopt(this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout})),this.destroyResourceIfOwned(n),this._dynamicAttributeBufferSources={},this.applyVectorAttributes(),this.indexBuffer&&this.vertexArray.setIndexBuffer(this.indexBuffer)}setParameters(e){hr(e,this.parameters,2)||(this.parameters=e,this.device.type==="webgl"?this.setNeedsRedraw("parameters"):this._setPipelineNeedsUpdate("parameters"))}setInstanceCount(e){this.instanceCount=e,this.isInstanced===void 0&&e>0&&(this.isInstanced=!0),this.setNeedsRedraw("instanceCount")}setVertexCount(e){this.vertexCount=e,this._vertexCountSet=!0,this.setNeedsRedraw("vertexCount")}setIndexCount(e){this.indexCount=e,this.setNeedsRedraw("indexCount")}setDrawOffsets({firstVertex:e,firstIndex:n}){this.firstVertex=e,this.firstIndex=n,this.setNeedsRedraw("drawOffsets")}setShaderInputs(e){const n=new Ya(this.device,e.modules,{owner:this}),i={};try{for(const[s,o]of Object.entries(e.modules))vl(o)&&this._usesManagedUniformBuffer(s)&&(i[`${s}Uniforms`]=n.getManagedUniformBuffer(s))}catch(s){throw n.destroy(),s}const r=this._uniformStore;if(r?.owner===this){const s=new Set(Array.from(r.uniformBuffers.values()).filter(o=>o.owner===r));for(const[o,a]of Object.entries(this.bindings)){const c=Ci(a)?a.buffer:a;c instanceof H&&s.has(c)&&delete this.bindings[o]}}this.shaderInputs=e,this._uniformStore=n,Object.assign(this.bindings,i),r&&this.destroyResourceIfOwned(r),this.setNeedsRedraw("shaderInputs")}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this.applyBindings(this._getShaderInputBindings()),this.setNeedsRedraw("shaderInputs")}_getShaderInputBindings(){return this.shaderInputs.getBindingValues()}setBindings(e){this.applyBindings(e)}applyBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw("bindings")}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw("transformFeedback")}setIndexBuffer(e){this.indexVector&&(this.indexCount=void 0,this.firstVertex=0,this.firstIndex=0),this.indexVector=null;const n=e instanceof xt?e.buffer:e;this._dynamicIndexBufferSource=e instanceof xt?{source:e,generation:e.generation}:null,this.bindIndexBuffer(n),this.setNeedsRedraw("indexBuffer")}setAttributes(e,n){Object.assign(this.currentAttributes,e);for(const s of Object.keys(e))this.currentAttributeByteOffsets[s]=n?.byteOffsets?.[s]??0;this._drawBlockedReason=!1;const i=n?.disableWarnings??this.props.disableWarnings;e.indices&&D.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)(),this.bufferLayout=Wf(this.pipeline.shaderLayout,this.bufferLayout);const r=new rM(this.bufferLayout);for(const[s,o]of Object.entries(e)){const a=o instanceof xt?o.buffer:o,c=r.getBufferLayout(s);if(!c){i||D.warn(`Model(${this.id}): Missing layout for buffer "${s}".`)();continue}const l=r.getAttributeNamesForBuffer(c);let u=!1;for(const f of l){const h=this._attributeInfos[f];if(h){const d=this.device.type==="webgpu"?this.vertexArray.getBufferSlot(h.bufferName):h.location;if(d===null){i||D.warn(`Model(${this.id}): Missing vertex array slot for buffer "${h.bufferName}".`)();continue}const p=n?.byteOffsets?.[s]??0;this.vertexArray.setBuffer(d,a,p),o instanceof xt?this._dynamicAttributeBufferSources[d]={source:o,generation:o.generation,byteOffset:p}:delete this._dynamicAttributeBufferSources[d],u=!0}}!u&&!i&&D.warn(`Model(${this.id}): Ignoring buffer "${a.id}" for unknown attribute "${s}"`)()}this.setNeedsRedraw("attributes")}setConstantAttributes(e,n){for(const[i,r]of Object.entries(e)){const s=this._attributeInfos[i];s?this.vertexArray.setConstantWebGL(s.location,r):(n?.disableWarnings??this.props.disableWarnings)||D.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${i}"`)()}this.setNeedsRedraw("constants")}_areBindingsLoading(){for(const e of Object.values(this.bindings))if(Kn(e)&&!e.isReady)return e.id;return!1}_getBindings(e=this._getCurrentShaderLayout()){const n={};for(const[i,r]of Object.entries(this.bindings)){const s=DM(i,r,e);s&&(n[i]=s)}return n}_getBindGroups(e=this._getCurrentShaderLayout(),n=this._getBindings(e)){return e.bindings.length?S1(e,n):{0:n}}_getBindGroupCacheKeys(){return{}}_getBindingsUpdateTimestamp(){let e=0;this._dynamicIndexBufferSource&&(e=Math.max(e,this._dynamicIndexBufferSource.source.updateTimestamp));for(const n of Object.values(this._dynamicAttributeBufferSources))e=Math.max(e,n.source.updateTimestamp);for(const n of Object.values(this.bindings))n instanceof Li?e=Math.max(e,n.texture.updateTimestamp):n instanceof H||n instanceof ue||n instanceof yo||n instanceof xt?e=Math.max(e,n.updateTimestamp):Kn(n)?e=n.isReady?Math.max(e,n.updateTimestamp):1/0:Ci(n)&&(e=Math.max(e,(n.buffer instanceof xt,n.buffer.updateTimestamp)));return e}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||=e,this._drawBlockedReason=!1,this.setNeedsRedraw(e)}_getDrawParameters(){return this.parameters}_updatePipeline(){const e=this._preparePipelineUpdate();if(e){let n;try{n=this.pipelineFactory.createRenderPipeline(e.props)}catch(i){throw this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this._pipelineNeedsUpdate="pipeline creation failed",i}this._finishPipelineUpdate(n,e.request)}return this.pipeline}async _updatePipelineAsync(){const e=this._preparePipelineUpdate();if(e){let n;try{n=await this.pipelineFactory.createRenderPipelineAsync(e.props)}catch(i){if(this._releasePipelineShaders(e.vertexShader,e.fragmentShader),!this.destroyed&&e.request<this._installedPipelineRequest)return this.pipeline;throw this._pipelineNeedsUpdate="asynchronous pipeline creation failed",i}if(this.destroyed)throw this.pipelineFactory.release(n),this._releasePipelineShaders(e.vertexShader,e.fragmentShader),new Error("Model destroyed during pipeline initialization");if(e.request<this._installedPipelineRequest)return this.pipelineFactory.release(n),this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this.pipeline;this._finishPipelineUpdate(n,e.request)}return this.pipeline}bindIndexBuffer(e){this.usesWebGPUStripTopology()&&e?.indexType!==this.indexBuffer?.indexType&&this._setPipelineNeedsUpdate("stripIndexFormat"),this.indexBuffer=e,this.vertexArray.setIndexBuffer(e)}usesWebGPUStripTopology(){return this.device.type==="webgpu"&&(this.topology==="line-strip"||this.topology==="triangle-strip")}_getPipelineParameters(e=this._getDrawParameters()){const n=this.indexBuffer?.indexType;this.usesWebGPUStripTopology()&&(n==="uint16"||n==="uint32")&&(e={...e,stripIndexFormat:n});const i=this._depthStencilAttachmentFormat;if(i===!1){const{clearDepth:s,depthBias:o,depthBiasClamp:a,depthBiasSlopeScale:c,depthCompare:l,depthFormat:u,depthWriteEnabled:f,stencilBack:h,stencilCompare:d,stencilDepthFailOperation:p,stencilFailOperation:m,stencilFront:g,stencilPassOperation:b,stencilReadMask:v,stencilWriteMask:y,..._}=e;return _}const r=i&&e.depthFormat&&i!==e.depthFormat;if(this.device.type==="webgpu"&&!this.topology.startsWith("triangle")&&("depthBias"in e||"depthBiasSlopeScale"in e||"depthBiasClamp"in e)){const{depthBias:s,depthBiasSlopeScale:o,depthBiasClamp:a,...c}=e;return r&&(c.depthFormat=i),c}return r?{...e,depthFormat:i}:e}_preparePipelineUpdate(){if(!this._pipelineNeedsUpdate)return null;const e=++this._pipelineRequest;this.pipeline&&D.log(1,`GPUVectorModel ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),this._pipelineNeedsUpdate=!1;let n=null,i=null;try{n=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:"vertex",source:this.source||this.vs,debugShaders:this.props.debugShaders}),this.source?i=n:this.fs&&(i=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:"fragment",source:this.fs,debugShaders:this.props.debugShaders}))}catch(r){throw this._releasePipelineShaders(n,i),this._pipelineNeedsUpdate="shader creation failed",r}return{request:e,props:{...this.props,bindings:void 0,bufferLayout:this.bufferLayout,colorAttachmentFormats:this._colorAttachmentFormats,depthStencilAttachmentFormat:this._depthStencilAttachmentFormat===!1?void 0:this._depthStencilAttachmentFormat??this.props.depthStencilAttachmentFormat,topology:this.topology,parameters:this._getPipelineParameters(),bindGroups:void 0,vs:n,fs:i},vertexShader:n,fragmentShader:i}}_finishPipelineUpdate(e,n){const i=this.pipeline;this.pipeline=e,this._installedPipelineRequest=n,i&&(this.pipelineFactory.release(i),this._releasePipelineShaders(i.vs,i.fs??null)),this._attributeInfos=U1(e.shaderLayout,this.bufferLayout)}_releasePipelineShaders(e,n){e&&this.shaderFactory.release(e),n&&n!==e&&this.shaderFactory.release(n)}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){const e=D.level>3?0:BM;D.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,D.group(Xt,`>>> DRAWING MODEL ${this.id}`,{collapsed:D.level<=2})())}_logDrawCallEnd(){if(this._logOpen){const e=Zw(this.pipeline.shaderLayout,this.id);D.table(Xt,e)();const n=this.shaderInputs.getDebugTable();D.table(Xt,n)();const i=this._getAttributeDebugTable();D.table(Xt,this._attributeInfos)(),D.table(Xt,i)(),D.groupEnd(Xt)(),this._logOpen=!1}}_drawCount=0;_logFramebuffer(e){const n=this.device.props.debugFramebuffers;if(this._drawCount++,!n)return;const i=e.props.framebuffer;Jw(e,i,{id:i?.id||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){const e={};for(const[n,i]of Object.entries(this._attributeInfos)){const r=this.vertexArray.attributes[i.location];e[i.location]={name:n,type:i.shaderType,values:r?this._getBufferOrConstantValues(r,i.bufferDataType):"null"}}if(this.vertexArray.indexBuffer){const{indexBuffer:n}=this.vertexArray,i=n.indexType==="uint32"?new Uint32Array(n.debugData):new Uint16Array(n.debugData);e.indices={name:"indices",type:n.indexType,values:i.toString()}}return e}_getBufferOrConstantValues(e,n){const i=wi.getTypedArrayConstructor(n);return(e instanceof H?new i(e.debugData):e).toString()}_getCurrentShaderLayout(){return this.pipeline?.shaderLayout||this.props.shaderLayout||{bindings:[]}}_syncDynamicBuffers(){if(this._dynamicIndexBufferSource&&this._dynamicIndexBufferSource.generation!==this._dynamicIndexBufferSource.source.generation){const e=this._dynamicIndexBufferSource.source.buffer;this.bindIndexBuffer(e),this._dynamicIndexBufferSource.generation=this._dynamicIndexBufferSource.source.generation,this.setNeedsRedraw("dynamic index buffer")}for(const[e,n]of Object.entries(this._dynamicAttributeBufferSources))n.generation!==n.source.generation&&(this.vertexArray.setBuffer(Number(e),n.source.buffer,n.byteOffset),n.generation=n.source.generation,this.setNeedsRedraw("dynamic attribute buffer"))}_syncAttachmentFormats(e){if(this.device.type!=="webgpu")return;const n=e.framebuffer||e.props.framebuffer,i=e.props,r=i.colorAttachmentFormats??n?.colorAttachments?.map(a=>UM(a?.texture?.format)),s=n?.depthStencilAttachment,o=i.depthStencilAttachmentFormat??(n?s?VM(s.props?.format??s.texture?.format):!1:void 0);(!hr(this._colorAttachmentFormats,r,1)||this._depthStencilAttachmentFormat!==o)&&(this._colorAttachmentFormats=r,this._depthStencilAttachmentFormat=o,this._setPipelineNeedsUpdate("attachment formats"))}}function da(t,e){return t.shaderLanguage!==void 0&&t.shaderLanguage!==e?!1:e==="glsl"?"assembleGLSLShaderPair"in t&&typeof t.assembleGLSLShaderPair=="function":"assembleWGSLShader"in t&&typeof t.assembleWGSLShader=="function"}function FM(t,e){return!t||Object.keys(e).length===0?t:{...t,attributes:t.attributes.map(n=>{const i=n.name.startsWith("_luma_")?n.name.slice(6):null;return i&&e[i]?{...n,name:i}:n})}}function DM(t,e,n){if(Kn(e)){const i=nm(n,t,{fallbackGroup:0});return i?e.resolveTextureBinding(i):null}return e instanceof xt?e.buffer:Ci(e)?Kp(e):e}function UM(t){return t&&!rm(t)?t:null}function VM(t){return t&&rm(t)?t:void 0}function rm(t){return OM.includes(t)}class uc extends dt{id;userData={};topology;bufferLayout=[];vertexCount;indices;attributes;constructor(e,n=[...Object.values(e.attributes),...e.indices?[e.indices]:[]]){if(super(),this.id=e.id||bo("geometry"),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices&&!(this.indices.usage&H.INDEX))throw new Error("Index buffer must have INDEX usage");try{for(const i of n)this.adopt(i);e.owner!==void 0&&this.transferOwnershipTo(e.owner)}catch(i){for(const r of this.ownedResources)r.transferOwnershipTo(void 0);throw i}}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}}function fc(t,e,n){if(e instanceof uc)return e;const i=_p(e),r=kM(t,i);let s={};try{const o=$M(t,i);return s=o.attributes,new uc({owner:n?.owner,topology:i.topology||"triangle-list",bufferLayout:o.bufferLayout,vertexCount:i.vertexCount,indices:r,attributes:s})}catch(o){r?.destroy();for(const a of Object.values(s))a.destroy();throw o}}function kM(t,e){if(!e.indices)return;const n=e.indices.value;return t.createBuffer({usage:H.INDEX,data:n})}function $M(t,e){const n={};try{for(const[i,r]of Object.entries(e.attributes)){const s=e.bufferLayout?.find(o=>o.name===i)?.name||Ur(i);r&&(n[s]=t.createBuffer({data:r.value,id:`${i}-buffer`}))}return{attributes:n,bufferLayout:e.bufferLayout||vp(e.attributes),vertexCount:e.vertexCount}}catch(i){for(const r of Object.values(n))r.destroy();throw i}}class Yt extends dt{attributes;indices;topology;vertexCount;bufferLayout;constructor(e){super(e),this.attributes=e.attributes,this.indices=e.indices??null,this.topology=e.topology??"triangle-list",this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout}}function th(t,e){const n={};for(const[a,c]of Object.entries(t.attributes)){const l=t.bufferLayout.find(d=>d.name===a),u=l?.format,f=l?.byteStride??(u?It.getVertexFormatInfo(u).byteLength:0),h=t.indices&&f?Math.floor(c.byteLength/f):t.vertexCount;n[a]={name:a,format:u,length:h,byteStride:f,rowByteLength:f,bufferLayout:l,data:[{buffer:c,byteOffset:0,length:h,format:u,byteStride:f,rowByteLength:f}]}}if(t.indices){const a=Math.min(...Object.values(n).map(c=>c.length));for(const[c,l]of Object.entries(n))n[c]={...l,length:a,data:l.data.map(u=>({...u,length:a}))}}const i=t.indices,r=i?.indexType==="uint32"?4:i?.indexType==="uint8"?1:2,s=i?i.byteLength/r:0,o=i?{name:"indices",format:i.indexType,length:s,byteStride:r,rowByteLength:r,data:[{buffer:i,byteOffset:0,length:s,format:i.indexType,byteStride:r,rowByteLength:r}]}:null;return new Yt({owner:e?.owner,attributes:n,indices:o,topology:t.topology,vertexCount:t.vertexCount,bufferLayout:t.bufferLayout})}class Ge extends gi{static defaultProps={...gi.defaultProps,material:void 0};static createRenderExecutable(e,n,i){$(!i.graphOutputs);const r=new Ge(e,{...i,bufferLayout:[...i.bufferLayout??[],...n.bufferLayout]});return{prepare(s){n.apply(r,s),r.predraw(s.commandEncoder)},encode(s){r.draw(s.renderPass)},destroy:()=>r.destroy()}}get sourceGeometry(){return this.sourceGeometryValue}constructor(e,n){const i=n.geometry===void 0?new.target.defaultProps.geometry:n.geometry;nh(i);const r=i&&!(i instanceof Yt)?fc(e,i):null;try{const o=r?th(r):i;super(e,{...n,geometry:o instanceof Yt?o:null})}catch(o){throw r&&r.owner===void 0&&r.destroy(),o}const s=r??(i instanceof Yt?i:null);s&&this.adopt(s),this._gpuGeometry=r,this.sourceGeometryValue=n.sourceGeometry??i,r&&this.setIndexCount(this.props.indexCount);try{n.bindings&&this.adoptTextureBindings(n.bindings)}catch(o){throw super.destroy(),o}}adoptTextureBindings(e){const n=[];try{for(const i of Object.values(e)){if(!(i instanceof ue))continue;const r=i.owner;this.adopt(i),r===void 0&&n.push(i)}}catch(i){for(const r of n)r.transferOwnershipTo(void 0);throw i}}_initializeProps(e){this.material=e.material||null,this._gpuGeometry=null,this.sourceGeometryValue=null,e.geometry&&super.setGeometry(e.geometry),super._initializeProps({...e,geometry:null})}_initializeAttributes(){super._initializeAttributes(),this._gpuGeometry&&super.setIndexCount(this.indexCountOverride)}onBeforeDestroy(){try{super.onBeforeDestroy()}finally{this._gpuGeometry=null,this.sourceGeometryValue=null}}setGeometry(e){nh(e);const n=this.getOwnedGeometry(this._gpuGeometry??this.props.geometry),i=e&&!(e instanceof Yt)?fc(this.device,e):null,r=i?th(i):e;try{super.setGeometry(r instanceof Yt?r:null)}catch(o){throw i&&i.owner===void 0&&i!==e&&i.destroy(),o}const s=i??(e instanceof Yt?e:null);s&&this.adopt(s),this._gpuGeometry=i,this.props.geometry=r instanceof Yt?r:null,n&&n!==this.getOwnedGeometry(s)&&n.destroy(),e instanceof Yt||super.setIndexCount(this.indexCountOverride),this.sourceGeometryValue=e}getOwnedGeometry(e){for(let n=e;n;n=n.owner)if(n.owner===this)return n}setIndexCount(e){this.indexCountOverride=e,super.setIndexCount(e)}setMaterial(e){this.material=e,this.setNeedsRedraw("material")}_usesManagedUniformBuffer(e){return!this.material?.ownsModule(e)}updateShaderInputs(e){super.updateShaderInputs(e),this.material?.updateShaderInputs(e)}_getShaderInputBindings(){const e=super._getShaderInputBindings(),n=this.material;return n?Object.fromEntries(Object.entries(e).filter(([i])=>!n.ownsBinding(i))):e}_areBindingsLoading(){const e=super._areBindingsLoading();if(e)return e;for(const n of Object.values(this.material?.bindings||{}))if(Kn(n)&&!n.isReady)return n.id;return!1}_getBindGroups(e=this._getCurrentShaderLayout(),n=this._getBindings(e)){const i=super._getBindGroups(e,n);for(const[r,s]of Object.entries(this.material?.getBindingsByGroup(e)||{})){const o=Number(r);i[o]={...i[o]||{},...s}}return i}_getBindGroupCacheKeys(){const e=this.material?.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){return Math.max(super._getBindingsUpdateTimestamp(),this.material?.getBindingsUpdateTimestamp()||0)}}function nh(t){(t instanceof Yt||t instanceof uc)&&$(!t.destroyed)}class GM extends G1{mixer;activeClip;onUpdate;previousTimeSeconds;constructor(e,n,i={}){if(super(e),this.mixer=n,this.onUpdate=i.onUpdate,this.activeClip=e[0]?.name,i.autoplay===!1)for(const r of e)r.playing=!1,r.action.stop();else i.autoplay==="first"&&this.activeClip&&this.selectClip(this.activeClip)}setUpdateHandler(e){return this.onUpdate=e,this}setTime(e){const n=e/1e3,i=this.previousTimeSeconds===void 0?0:n-this.previousTimeSeconds;this.previousTimeSeconds=n;const r=i*this.mixer.timeScale;this.clips.forEach(s=>{if(!s.playing){s.action.stop();return}if(s.action.paused)return;s.action.resume();const o=Math.max(0,n-s.startTime)*s.speed;s.action.setTime(o-r*s.action.timeScale)}),this.mixer.update(i),this.onUpdate?.()}update(e){this.mixer.update(e),this.onUpdate?.()}selectClip(e,n={}){const i=this.clips.find(o=>o.name===e);if(!i)throw new Error(`Unknown animation clip: ${e}`);const r=this.clips.find(o=>o.name===this.activeClip),s=n.crossFadeDuration||0;for(const o of this.clips)o!==i&&!(s>0&&o===r)&&(o.playing=!1,o.action.stop());return i.playing=!0,s>0&&r&&r!==i?(r.playing=!0,r.action.crossFadeTo(i.action,s)):i.action.reset().setEffectiveWeight(1).play(),this.activeClip=e,i}}class zM extends $1{clip;mixer;action;constructor(e,n=new Jc){super({name:e.name}),this.clip=e,this.mixer=n,this.action=n.clipAction(e).play()}applyTime(e){this.action.setTime(e),this.mixer.update(0)}}function Mr(t){const e=new Hn().set(1,0,0,0,1,0,t.offset[0],t.offset[1],1),n=new Hn().set(Math.cos(t.rotation),-Math.sin(t.rotation),0,Math.sin(t.rotation),Math.cos(t.rotation),0,0,0,1),i=new Hn().set(t.scale[0],0,0,0,t.scale[1],0,0,0,1);return Array.from(e.multiplyRight(n).multiplyRight(i))}function HM(t,e,n){return{id:n,getValue:()=>KM(t[0],e),setValue:i=>{for(const r of t)qM(r,e,i)}}}function jM(t,e,n=new Map,i){return{id:i,setValue:r=>{for(const s of t)ZM(s,e,r,n)}}}function WM(t,e,n={}){return{id:n.id,getValue:()=>{const i=t[e];return Array.isArray(i)?n.component===void 0?[...i]:[i[n.component]]:typeof i=="number"?[i]:[]},setValue:i=>{if(n.component!==void 0){const r=[...t[e]||[1,1,1]];r[n.component]=i[0],t[e]=r}else t[e]=i.length===1?i[0]:[...i];n.onChange?.()}}}function KM(t,e){const i=t.shaderInputs.getUniformValues().pbrMaterial?.[e.property];return Array.isArray(i)?e.component===void 0?[...i]:[i[e.component]]:typeof i=="number"?[i]:[]}function qM(t,e,n){const i=e.component!==void 0?{[e.property]:YM(XM(t,e.property),e.component,n[0])}:{[e.property]:n.length===1?n[0]:n};t.setProps({pbrMaterial:i})}function XM(t,e){const i=t.shaderInputs.getUniformValues().pbrMaterial?.[e];return Array.isArray(i)?[...i]:[]}function YM(t,e,n){const i=[...t];return i[e]=n,i}function ZM(t,e,n,i){const r=JM(i,t,e);switch(e.path){case"offset":e.component!==void 0?r.offset[e.component]=n[0]:r.offset=[n[0],n[1]];break;case"rotation":r.rotation=n[0];break;case"scale":e.component!==void 0?r.scale[e.component]=n[0]:r.scale=[n[0],n[1]];break}t.setProps({pbrMaterial:{[e.uniform]:Mr(r)}})}function JM(t,e,n){const i=t.get(e)||{};let r=i[n.textureSlot];return r||(r={offset:[...n.baseTransform.offset],rotation:n.baseTransform.rotation,scale:[...n.baseTransform.scale]},i[n.textureSlot]=r,t.set(e,i)),r}function QM(t,e){const n=()=>{const r=t.get(e);if(!r||!r.every(s=>typeof s=="number"||typeof s=="boolean"))throw new Error("Missing numeric animation property");return r},i=typeof n()[0]=="boolean";return{id:e,getValue:()=>n().map(Number),setValue:r=>{if(!t.set(e,i?[r[0]!==0]:[...r]))throw new Error("Animation property is not writable")}}}class eT{entries=new Map;set(e,n,i){let r=this.entries.get(e);r||(r=new Map,this.entries.set(e,r)),r.set(n,i)}get(e,n=0){return this.entries.get(e)?.get(n)}}class tT{bindings;gpuDriven=new Set;scenes;constructor(e){this.scenes=e.scenes,this.bindings=e.bindings,this.update()}update(){if(this.gpuDriven.size===this.bindings.length)return;const e=new Map;for(const n of this.scenes)n.preorderTraversal((i,{worldMatrix:r})=>{i instanceof Ee&&e.set(i,new Q(r))});for(const n of this.bindings)if(!this.gpuDriven.has(n)){Mp({joints:n.joints,meshNode:n.node,worldMatrices:e,inverseBindMatrices:n.inverseBindMatrices,target:n.jointMatrices}),n.skinJointMatrices&&(n.skinJointMatrices instanceof H?n.skinJointMatrices.write(n.jointMatrices):n.skinJointMatrices.writeData(n.jointMatrices,{width:n.joints.length*4,height:1}));for(const i of n.models)i.model.shaderInputs.setProps({skin:n.skinJointMatrices?{jointMatrices:[],skinJointMatrices:n.skinJointMatrices}:{jointMatrices:n.jointMatrices}})}}claimGPUPalette(e){if(!this.bindings.includes(e)||!(e.skinJointMatrices instanceof H))throw new Error("GPU skinning requires an owned storage palette");if(this.gpuDriven.has(e))throw new Error("Skin palette already has a GPU producer");this.gpuDriven.add(e);let n=!1;return()=>{n||(n=!0,this.gpuDriven.delete(e))}}getBinding(e){return this.bindings.find(n=>n.node===e)}destroy(){for(const e of this.bindings)e.skinJointMatrices?.destroy()}}function nT(t,e,n){if(t.type==="webgpu")return t.createBuffer({id:`${e}-skin-joint-matrices`,byteLength:n.byteLength,usage:H.STORAGE|H.COPY_DST});const i=n.length/4;if(i>t.limits.maxTextureDimension2D)throw new Error("Skin palette exceeds the device texture width limit");return t.createTexture({id:`${e}-skin-joint-matrices`,format:"rgba32float",width:i,height:1,usage:ue.SAMPLE|ue.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}})}class iT{variants;names;activeVariant=null;bindings;constructor(e){this.variants=e.variants,this.names=this.variants.map(n=>n.name),this.bindings=e.bindings}selectVariant(e){const n=this.variants.find(i=>i.name===e);if(!n)throw new Error(`Unknown material variant: ${e}`);for(const{modelNode:i,...r}of this.bindings){const s=r.mappings.get(n.index);i.model.setMaterial(s?.material||r.defaultMaterial),i.model.setParameters(s?.parameters||r.defaultParameters)}this.activeVariant=e}resetVariant(){for(const{modelNode:e,...n}of this.bindings)e.model.setMaterial(n.defaultMaterial),e.model.setParameters(n.defaultParameters);this.activeVariant=null}}class ih{scenes;bindings=new Map;cameraDepths=new Map;constructor(e){this.scenes=e.scenes;for(const n of e.bindings){const{definition:i}=n,r=new _e(i.viewDirection||[0,0,1]),s=new _e(i.up||[0,1,0]);$(r.magnitude()>0&&s.magnitude()>0),$(new _e(r).normalize().cross(new _e(s).normalize()).magnitude()>1e-6),this.bindings.set(n.node,n)}}getDrawEntries(e){const{sceneIndex:n=0,cameraId:i="default"}=e,r=this.scenes[n];$(r);const s=new Q(e.viewMatrix),o=new Q(s).invert(),a=new _e(o.getTranslation()),c=new _e(1,0,0).transformAsVector(o).normalize(),l=new _e(0,1,0).transformAsVector(o).normalize();let u=this.cameraDepths.get(i);u||(u=new Map,this.cameraDepths.set(i,u));const f=new Set,h=[],d=(p,m,g,b=0)=>{if(!p.display)return;let v=new Q(m).multiplyRight(p.matrix);const y=this.bindings.get(p),_=g||!!y?.definition.overlay;if(y?.definition.overlay&&(b=new _e(v.getTranslation()).distance(a)),y){f.add(p);const x=new _e(v.getTranslation()),w=new _e(a).subtract(x);w.magnitude()<1e-8&&w.copy([o[8],o[9],o[10]]),y.definition.rotationAxis==="y"&&(w[1]=0,w.magnitude()<1e-8&&w.copy([0,0,1])),w.normalize();let T=y.definition.rotationAxis==="y"?new _e(0,1,0):new _e(w).cross(c);T.magnitude()<1e-8&&(T=new _e(l).subtract(new _e(w).scale(l.dot(w)))),T.normalize();const C=rh(w,T),L=y.matrixAuthored?new _e(p.matrix.getScale()):new _e(p.scale);y.matrixAuthored&&p.matrix.determinant()<0&&(L[0]=-L[0]);const P=new _e(y.definition.viewDirection||[0,0,1]).multiply(L),N=new _e(y.definition.up||[0,1,0]).multiply(L),O=P.magnitude()>1e-8&&N.magnitude()>1e-8&&new _e(P).normalize().cross(new _e(N).normalize()).magnitude()>1e-8,B=rh(O?P:new _e(y.definition.viewDirection||[0,0,1]),O?N:new _e(y.definition.up||[0,1,0]));if(y.definition.scaleWithDistance){const G=Math.abs(new _e(x).transformAsPoint(s)[2]);!u.has(p)&&G>1e-8&&u.set(p,G);const A=u.get(p);A!==void 0&&L.scale(G/A)}v=new Q().translate(x).multiplyRight(C).multiplyRight(B.transpose()).scale(L)}if(p instanceof Ee)for(const x of p.children)d(x,v,_,b);else h.push({node:p,modelMatrix:v,overlay:_,distance:b,depth:-new _e(v.getTranslation()).transformAsPoint(s)[2]})};d(r,new Q,!1);for(const p of u.keys())f.has(p)||u.delete(p);return h.sort((p,m)=>Number(p.overlay)-Number(m.overlay)||(p.overlay?m.distance-p.distance||m.depth-p.depth:0)),h}resetCamera(e="default"){this.cameraDepths.delete(e)}destroy(){this.bindings.clear(),this.cameraDepths.clear()}}function rh(t,e){t=new _e(t).normalize();const n=new _e(e).cross(t).normalize();return e=new _e(t).cross(n).normalize(),new Q([n[0],n[1],n[2],0,e[0],e[1],e[2],0,t[0],t[1],t[2],0,0,0,0,1])}class rT{bindings;useByteColors;lights=[];constructor(e,n=!0){this.bindings=e,this.useByteColors=n,this.update()}update(){this.lights.length=0,this.collectLights(this.lights)}getSceneLights(e){const n=[];return e.display&&this.collectLights(n,e),n}collectLights(e,n){for(const{path:i,definition:r}of this.bindings){const s=n?i.findIndex(l=>n.children.includes(l)):0;if(s<0||s>=i.length)continue;const o=s===0?i:i.slice(s);if(o.some(l=>!l.display))continue;const a=n?new Q(n.matrix):new Q;for(const l of o)a.multiplyRight(l.matrix);const c=sT(r,a,this.useByteColors);c&&e.push(c)}}}function sT(t,e,n){const i=oT(t.color||[1,1,1],n),r=t.intensity??1;switch(t.type){case"directional":return cT(e,i,r);case"point":return aT(e,i,r,t.range);case"spot":return lT(e,i,r,t.range,t.spot);default:return}}function oT(t,e){return e?t.map(n=>n*255):gl(t,!1)}function aT(t,e,n,i){return{type:"point",position:om(t),color:e,intensity:n,attenuation:sm(i)}}function cT(t,e,n){return{type:"directional",direction:am(t),color:e,intensity:n}}function lT(t,e,n,i,r={}){const s=om(t),o=am(t);return{type:"spot",position:s,direction:o,color:e,intensity:n,attenuation:sm(i),innerConeAngle:r.innerConeAngle??0,outerConeAngle:r.outerConeAngle??Math.PI/4}}function sm(t){return t!==void 0&&t>0?[1,0,1/(t*t)]:[1e-6,0,1]}function om(t){return t.transformAsPoint([0,0,0])}function am(t){return t.transformAsVector([0,0,-1])}function sh(t){if(!t.every(Number.isFinite)||Math.abs(t[3])+Math.abs(t[7])+Math.abs(t[11])>1e-7||Math.abs(t[15]-1)>1e-7)throw new Error("Expected an affine transform");const e=[Math.hypot(t[0],t[1],t[2]),Math.hypot(t[4],t[5],t[6]),Math.hypot(t[8],t[9],t[10])];if(e.every(r=>r===0))return{position:[t[12],t[13],t[14]],rotation:[0,0,0,1],scale:e};if(e.some(r=>r<1e-10))throw new Error("Singular collider transforms are unsupported");t.determinant()<0&&(e[0]=-e[0]);const n=[t[0]/e[0],t[1]/e[0],t[2]/e[0],t[4]/e[1],t[5]/e[1],t[6]/e[1],t[8]/e[2],t[9]/e[2],t[10]/e[2]];for(const[r,s]of[[0,1],[0,2],[1,2]]){const o=n[r*3]*n[s*3]+n[r*3+1]*n[s*3+1]+n[r*3+2]*n[s*3+2];if(Math.abs(o)>1e-5)throw new Error("Sheared collider transforms are unsupported")}const i=new hv().fromMatrix3(n).normalize();return{position:[t[12],t[13],t[14]],rotation:[i[0],i[1],i[2],i[3]],scale:e}}class uT{joints;constructor(e){this.joints=e}resolve(e,n){const i=new Map,r=new Map,s=(a,c,l)=>{if(i.has(a))throw new Error("Joint scene must be a tree");const u=new Q(c).multiplyRight(a.matrix),f=n.has(a)?a:l;if(i.set(a,u),r.set(a,f),a instanceof Ee)for(const h of a.children)s(h,u,f)};for(const a of e)s(a,new Q,null);const o=a=>{const c=i.get(a);if(!c)throw new Error("Joint attachment is outside the scene");const l=r.get(a)??null;let u=new Q(c);if(l){const h=sh(i.get(l));u=new Q().translate(h.position).multiplyRight(new Q().fromQuaternion(h.rotation)).invert().multiplyRight(u)}const f=sh(u);return{body:l,position:f.position,orientation:f.rotation}};return this.joints.map(a=>({joint:a,first:o(a.first),second:o(a.second)}))}}const fT={name:"publishedTransforms",uniformTypes:{bodyIndex:"i32",viewProjection:"mat4x4<f32>"},defaultUniforms:{bodyIndex:-1},source:`
struct PublishedTransforms {bodyIndex:i32,viewProjection:mat4x4f}
@group(0) @binding(auto) var<uniform> publishedTransforms:PublishedTransforms;
@group(0) @binding(auto) var<storage,read> publishedBodyMatrices:array<mat4x4f>;
`,bindingLayout:[{name:"publishedBodyMatrices",group:0}]};class oh extends Ee{release;constructor(e,n){super({owner:e}),this.release=n}onBeforeDestroy(){const e=this.release;this.release=null,e?.()}}class hT extends dt{root=new Ee({owner:this});scenes=[];defaultSceneIndex=0;nodesByIndex=new Map;nodesById=new Map;meshesByNode=new Map;lodLevelsByNodeIndex=new Map;batches=new Map;placementAssets=new Map;instantiate(e){$(!this.destroyed&&!this.root.destroyed&&!e.destroyed);let n=this.batches.get(e);n||(n={batch:e.createBatch().transferOwnershipTo(this),count:0},this.batches.set(e,n)),n.count++;const i=new oh(this,()=>this.releasePlacement(i));return this.placementAssets.set(i,e),this.root.add(i),i}draw(e,n){const i=new Map;if(!this.root.display)return 0;for(const s of this.root.children){if(!(s instanceof oh)||!s.display)continue;const o=this.placementAssets.get(s);if(!o)continue;const a=i.get(o)??[];a.push(new Q(this.root.matrix).multiplyRight(s.matrix)),i.set(o,a)}let r=0;for(const[s,o]of i)$(!s.destroyed),r+=this.batches.get(s).batch.draw(e,o,n);return r}releasePlacement(e){const n=this.placementAssets.get(e);if(!n)return;this.placementAssets.delete(e),this.root.remove(e);const i=this.batches.get(n);--i.count===0&&(this.batches.delete(n),this.destroyResourceIfOwned(i.batch))}onDestroy(){this.placementAssets.clear(),this.batches.clear()}}const at={blend:!0,blendColorOperation:"add",blendColorSrcFactor:"src-alpha",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha",stencilReadMask:255,stencilWriteMask:0,stencilCompare:"equal"},dT=`#version 300 es
void main() {
  vec2 position = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(position * 2.0 - 1.0, 0.0, 1.0);
}`,pT=`#version 300 es
precision highp float;
uniform vec2 u_center;
uniform float u_radius;
uniform float u_opacity;
out vec4 fragColor;
void main() {
  vec2 pos = (gl_FragCoord.xy - u_center) / u_radius;
  float r = length(pos);
  float edge = 1.0 - smoothstep(1.0 - 1.0 / u_radius, 1.0, r);
  float light = sqrt(max(0.0, 1.0 - r * r));
  fragColor = vec4(vec3(0.075, 0.16, 0.24) + light * vec3(0.08, 0.14, 0.20), edge * u_opacity);
}`;class mT{constructor(e){this.model=new Ge(e,{id:"l7-globe-surface",vs:dT,fs:pT,topology:"triangle-list",vertexCount:3,parameters:{...at,depthWriteEnabled:!1}})}draw(e,n){const[i,r]=n.centerPixel;this.model.props.uniforms={u_center:[i,n.height-r],u_radius:n.radius,u_opacity:1-n.mercatorWeight},this.model.draw(e)}destroy(){this.model.destroy()}}function gT(t){const e=t.props.requiredFeatures?.filter(n=>!t.features.has(n));if(e?.length)throw t.destroy(),new Error(`Missing required features: ${e.join(", ")}`)}const yT={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}},bT=t=>({drawBuffersWEBGL(e){return t.drawBuffers(e)},COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067}),vT=t=>({VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES(){return t.createVertexArray()},deleteVertexArrayOES(e){return t.deleteVertexArray(e)},isVertexArrayOES(e){return t.isVertexArray(e)},bindVertexArrayOES(e){return t.bindVertexArray(e)}}),_T=t=>({VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE(...e){return t.drawArraysInstanced(...e)},drawElementsInstancedANGLE(...e){return t.drawElementsInstanced(...e)},vertexAttribDivisorANGLE(...e){return t.vertexAttribDivisor(...e)}});function xT(t=!0){const e=HTMLCanvasElement.prototype;if(!t&&e.originalGetContext){e.getContext=e.originalGetContext,e.originalGetContext=void 0;return}e.originalGetContext=e.getContext,e.getContext=function(n,i){if(n==="webgl"||n==="experimental-webgl"){const r=this.originalGetContext("webgl2",i);return r instanceof HTMLElement&&ST(r),r}return this.originalGetContext(n,i)}}function ST(t){t.getExtension("EXT_color_buffer_float");const e={...yT,WEBGL_disjoint_timer_query:t.getExtension("EXT_disjoint_timer_query_webgl2"),WEBGL_draw_buffers:bT(t),OES_vertex_array_object:vT(t),ANGLE_instanced_arrays:_T(t)},n=t.getExtension.bind(t);t.getExtension=function(r){const s=n(r);return s||(r in e?e[r]:null)};const i=t.getSupportedExtensions;t.getSupportedExtensions=function(){return(i.apply(t)||[])?.concat(Object.keys(e))}}let ah=!1;async function wT(){{Sl();return}}function $R(t,e){return Sl(),t}async function MT(t){{Sl();return}}function GR(t){return null}function Sl(){ah||(ah=!0,D.warn("Import @luma.gl/core/webgl-debug before enabling WebGL debugging.")())}const Qi=1;class TT extends Hv{type="webgl";enforceWebGL2(e){xT(e)}isSupported(){return typeof WebGL2RenderingContext<"u"}isDeviceHandle(e){return typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext?!0:(typeof WebGLRenderingContext<"u"&&e instanceof WebGLRenderingContext&&D.warn("WebGL1 is not supported",e)(),!1)}async attach(e,n={}){const{WebGLDevice:i}=await Tu(async()=>{const{WebGLDevice:o}=await import("./webgl-device-rUeJjfhd.js");return{WebGLDevice:o}},__vite__mapDeps([0,1,2,3,4]));if(e instanceof i)return e;const r=i.getDeviceFromContext(e);if(r)return r;if(!AT(e))throw new Error("Invalid WebGL2RenderingContext");n=ch(n),await lh(n);const s=n.createCanvasContext===!0?{}:n.createCanvasContext;return new i({...n,_handle:e,createCanvasContext:{canvas:e.canvas,autoResize:!1,...s}})}async create(e={}){const{WebGLDevice:n}=await Tu(async()=>{const{WebGLDevice:i}=await import("./webgl-device-rUeJjfhd.js");return{WebGLDevice:i}},__vite__mapDeps([0,1,2,3,4]));e=ch(e),await lh(e);try{const i=new n(e);gT(i),D.groupCollapsed(Qi,`WebGLDevice ${i.id} created`)();const r=`${i._reused?"Reusing":"Created"} device with WebGL2 ${i.props.debug?"debug ":""}context: ${i.info.vendor}, ${i.info.renderer} for canvas: ${i.canvasContext.id}`;return D.probe(Qi,r)(),D.table(Qi,i.info)(),i}finally{D.groupEnd(Qi)(),D.info(Qi,"%cWebGL call tracing: luma.log.set('debug-webgl') ","color: white; background: blue; padding: 2px 6px; border-radius: 3px;")()}}}function AT(t){return typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext?!0:!!(t&&typeof t.createVertexArray=="function")}const CT=new TT;function ch(t){return{...t,debug:t.debug??$s.defaultProps.debug,debugWebGL:t.debugWebGL??$s.defaultProps.debugWebGL,debugSpectorJS:t.debugSpectorJS??!!D.get("debug-spectorjs")}}async function lh(t){const e=[];(t.debugWebGL||t.debug)&&e.push(wT()),t.debugSpectorJS&&e.push(MT());const n=await Promise.allSettled(e);for(const i of n)i.status==="rejected"&&D.error(`Failed to initialize debug libraries ${i.reason}`)()}function Et(t){if(Array.isArray(t))return V(t.length===4&&t.every(n=>Number.isFinite(n)&&n>=0&&n<=1),"Color must be an RGBA tuple with values from 0 to 1"),[...t];V(t.startsWith("#"),`Expected a hex color, got: ${t}`);let e=t.slice(1);return e.length===3&&(e=e.split("").map(n=>n+n).join("")),V((e.length===6||e.length===8)&&/^[0-9a-f]+$/i.test(e),`Invalid hex color: ${t}`),[parseInt(e.slice(0,2),16)/255,parseInt(e.slice(2,4),16)/255,parseInt(e.slice(4,6),16)/255,e.length===8?parseInt(e.slice(6,8),16)/255:1]}class wl{constructor(e,n){this.clearColor=n,this.device=e}static async create(e,n="#00000000"){const[i,r,s,o]=Et(n),a=await t_.createDevice({type:"webgl",adapters:[CT],webgl:{stencil:!0,premultipliedAlpha:!0},createCanvasContext:{canvas:e,useDevicePixels:!1,autoResize:!1}});return new wl(a,[i*o,r*o,s*o,o])}render(e){const n=this.device.beginRenderPass({clearColor:this.clearColor,clearStencil:0});e(n),n.end()}}class IT{constructor(e){this.map=e,this.listeners=new Set,this.onMove=()=>{const n=this.getCameraState();for(const i of this.listeners)i(n)},this.map.on("move",this.onMove)}getCameraState(){const e=this.map.getCenter();return{longitude:e.lng,latitude:e.lat,zoom:this.map.getZoom(),bearing:this.map.getBearing(),pitch:this.map.getPitch()}}getCanvas(){return this.map.redraw?.(),this.map.getCanvas?.()}createViewport(e,n,i){return new sn(this.getCameraState(),e,n,i,this.map.getRenderWorldCopies?.()??!0)}setCameraState(e){V(this.map.jumpTo,"Basemap does not support camera updates");const{longitude:n,latitude:i,zoom:r,bearing:s,pitch:o}={...this.getCameraState(),...e};this.map.jumpTo({center:[n,i],zoom:r,bearing:s,pitch:o})}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){this.map.off("move",this.onMove),this.listeners.clear()}}const uh=512,ET=Math.PI*2;class LT extends sn{constructor(e,n,i,r,s){super(n,i,r,s),this.map=e,this.customViewProjection=n.pitch>0?this.buildViewProjection(n):null}get viewProjectionMatrix(){return this.customViewProjection??super.viewProjectionMatrix}project(e){const n=this.map.lngLatToContainer?.(e);if(!n)return super.project(e);const i=n.getX?.()??n.x,r=n.getY?.()??n.y;return typeof i=="number"&&typeof r=="number"?[i*this.dpr,r*this.dpr]:super.project(e)}unproject(e){const n=super.unproject(e),i=this.map.containerToLngLat?.([e[0]/this.dpr,e[1]/this.dpr]);if(!i)return n;const r=i.getLng?.()??i.lng,s=i.getLat?.()??i.lat;if(typeof r!="number"||typeof s!="number")return n;const o=Math.round((n[0]-r)/360);return[r+o*360,s]}buildViewProjection(e){const n=this.map.customCoords;if(!n)return null;try{const r=[e.longitude,e.latitude,0],s=[e.longitude+.01,e.latitude,0],o=[e.longitude,e.latitude+.01,0],[a,c,l]=n.lngLatsToCoords([r,s,o]),[u,f]=this.mercatorWorld(e.longitude,e.latitude),[h]=this.mercatorWorld(e.longitude+.01,e.latitude),[,d]=this.mercatorWorld(e.longitude,e.latitude+.01),p=[(c[0]-a[0])/(h-u),(c[1]-a[1])/(h-u),0],m=[(l[0]-a[0])/(d-f),(l[1]-a[1])/(d-f),0],g=[0,0,1/this.unitsPerMeter],b=[a[0]-p[0]*u-m[0]*f,a[1]-p[1]*u-m[1]*f,0],v=new Q([p[0],p[1],p[2],0,m[0],m[1],m[2],0,g[0],g[1],g[2],0,b[0],b[1],b[2],1]),y=n.getCameraParams();return Array.from(new Q().perspective({fovy:y.fov*Math.PI/180,aspect:this.width/this.height,near:y.near,far:y.far}).multiplyRight(new Q().lookAt({eye:y.position,center:y.lookAt,up:y.up})).multiplyRight(v).toArray())}catch{return null}}mercatorWorld(e,n){const i=Math.max(-85.05112878,Math.min(85.05112878,n));return[(e/360+.5)*uh,(.5+Math.asinh(Math.tan(i*Math.PI/180))/ET)*uh]}}const fh=1;class RT{constructor(e){this.map=e,this.listeners=new Set,this.events=["mapmove","dragging","zoomchange","rotatechange","pitchchange"],this.onChange=()=>{const i=this.getCameraState();for(const r of this.listeners)r(i)};const n=this.map.customCoords;if(n){const i=this.map.getCenter();n.setCenter(n.lngLatsToCoords([[i.lng,i.lat]])[0])}for(const i of this.events)this.map.on(i,this.onChange)}createViewport(e,n,i){return new LT(this.map,this.getCameraState(),e,n,i)}getCameraState(){const e=this.map.getCenter();return{longitude:e.lng,latitude:e.lat,zoom:this.map.getZoom()-fh,bearing:this.map.getRotation(),pitch:this.map.getPitch()}}getCanvas(){return this.map.getContainer().querySelector("canvas.amap-layer")??void 0}setCameraState(e){const{longitude:n,latitude:i,zoom:r}={...this.getCameraState(),...e},s=e.longitude!==void 0||e.latitude!==void 0||e.zoom!==void 0;V((!s||this.map.setZoomAndCenter)&&(e.bearing===void 0||this.map.setRotation)&&(e.pitch===void 0||this.map.setPitch),"Basemap does not support camera updates"),s&&this.map.setZoomAndCenter?.(r+fh,[n,i],!0),e.bearing!==void 0&&this.map.setRotation?.(e.bearing,!0),e.pitch!==void 0&&this.map.setPitch?.(e.pitch,!0)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){for(const e of this.events)this.map.off(e,this.onChange);this.listeners.clear()}}const hh=1.75;class PT{constructor(e){this.map=e,this.listeners=new Set,this.events=["update","moveend","zoomend"],this.onChange=()=>{const n=this.getCameraState();for(const i of this.listeners)i(n)};for(const n of this.events)e.addEventListener(n,this.onChange)}getCameraState(){const{lng:e,lat:n}=this.map.getCenter();return{longitude:e,latitude:n,zoom:this.map.getZoom()-hh,bearing:(360-this.map.getHeading())%360,pitch:this.map.getTilt()}}createViewport(e,n,i){return new sn(this.getCameraState(),e,n,i,!0,35)}setCameraState(e){const n={noAnimation:!0};if(e.longitude!==void 0||e.latitude!==void 0){const{lng:i,lat:r}=this.map.getCenter(),s=this.map.getContainer().ownerDocument.defaultView;this.map.setCenter(new s.BMapGL.Point(e.longitude??i,e.latitude??r),n)}e.zoom!==void 0&&this.map.setZoom(e.zoom+hh,n),e.bearing!==void 0&&this.map.setHeading((360-e.bearing)%360,n),e.pitch!==void 0&&this.map.setTilt(e.pitch,n)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){for(const e of this.events)this.map.removeEventListener(e,this.onChange);this.listeners.clear()}}const dh=1;class NT{constructor(e){this.map=e,this.listeners=new Set,this.events=["drag","pan","rotate","pitch","zoom"],this.onChange=()=>{const n=this.getCameraState();for(const i of this.listeners)i(n)};for(const n of this.events)e.on(n,this.onChange)}getCameraState(){const{lng:e,lat:n}=this.map.getCenter();return{longitude:e,latitude:n,zoom:this.map.getZoom()-dh,bearing:(360-this.map.getRotation())%360,pitch:this.map.getPitch()}}createViewport(e,n,i){return new sn(this.getCameraState(),e,n,i,!0,30)}setCameraState(e){if(e.longitude!==void 0||e.latitude!==void 0){const{lng:n,lat:i}=this.map.getCenter(),r=this.map.getContainer().ownerDocument.defaultView;this.map.setCenter(new r.TMap.LatLng(e.latitude??i,e.longitude??n))}e.zoom!==void 0&&this.map.setZoom(e.zoom+dh),e.bearing!==void 0&&this.map.setRotation((360-e.bearing)%360),e.pitch!==void 0&&this.map.setPitch(e.pitch)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){for(const e of this.events)this.map.off(e,this.onChange);this.listeners.clear()}}const ph=1;class BT{constructor(e){this.map=e,this.listeners=new Set,this.onChange=()=>{const s=this.getCameraState();for(const o of this.listeners)o(s)},this.getCameraState();const n=e.getDiv().ownerDocument.defaultView,{OverlayView:i,Point:r}=n.google.maps;this.Point=r,this.overlay=new i,this.overlay.onAdd=()=>{},this.overlay.onRemove=()=>{},this.overlay.draw=this.onChange,this.overlay.setMap(e),this.subscriptions=["idle","heading_changed","tilt_changed"].map(s=>e.addListener(s,this.onChange))}getCameraState(){const e=this.map.getCenter(),n=this.map.getZoom();return V(e&&n!==void 0,"Google Maps requires center and zoom"),{longitude:e.lng(),latitude:e.lat(),zoom:n-ph,bearing:this.map.getHeading()??0,pitch:this.map.getTilt()??0}}createViewport(e,n,i){const r=this.getCameraState(),s=this.overlay.getProjection();if(s&&r.bearing===0&&r.pitch===0){const o=e/i/2,a=n/i/2,c=64,l=s.fromContainerPixelToLatLng(new this.Point(o,a),!0),u=s.fromContainerPixelToLatLng(new this.Point(o+c,a),!0);if(l&&u){const f=u.lng()-l.lng();f>0&&(r.longitude=l.lng(),r.latitude=l.lat(),r.zoom=Math.log2(c*360/(512*f)))}}return new sn(r,e,n,i)}setCameraState(e){const{longitude:n,latitude:i,zoom:r,bearing:s,pitch:o}=e,a={};if(n!==void 0||i!==void 0){const c=this.getCameraState();a.center={lng:n??c.longitude,lat:i??c.latitude}}r!==void 0&&(a.zoom=r+ph),s!==void 0&&(a.heading=s),o!==void 0&&(a.tilt=o),this.map.moveCamera(a)}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}destroy(){this.overlay.setMap(null);for(const e of this.subscriptions)e.remove();this.listeners.clear()}}function OT(t,e,n,i,{longitude:r,latitude:s}){const o=t.unproject(n),a=e.unproject(i);if(![...o,...a].every(Number.isFinite))return{};if(!t.projection){const[l,u]=ft(o),[f,h]=ft(a);if(!mh(t,l,u)||!mh(e,f,h))return{};const[d,p]=ft([r,s]);return[r,s]=jn([d+l-f,p+u-h]),{longitude:r,latitude:s}}let c=o[0]-a[0];return t.projection==="globe"&&(c-=360*Math.round(c/360)),{longitude:r+c,latitude:s+o[1]-a[1]}}function mh(t,e,n){const i=t.viewProjectionMatrix;return n>=0&&n<=512&&i[3]*e+i[7]*n+i[15]>0}function FT([[t,e],[n,i]],r,s){const o=r.width/r.dpr,a=r.height/r.dpr;if(r.projection!=="cartesian"&&n<t&&(n+=360),!r.projection){const f=new $a({width:o,height:a}).fitBounds([[t,e],[n,i]],{padding:s});return{longitude:f.longitude,latitude:f.latitude,zoom:f.zoom,bearing:0,pitch:0}}const c={longitude:(t+n)/2,latitude:(e+i)/2,zoom:0,bearing:0,pitch:0};let l=n-t,u=i-e;if(r.projection==="globe"){const f=new Ft(c,o,a,1);if(n-t>180||i-e>=180)l=u=2*f.radius;else{l=u=0;for(const h of[t,c.longitude,n])for(const d of[e,c.latitude,i]){const[p,m]=f.project([h,d]);l=Math.max(l,2*Math.abs(p-o/2)),u=Math.max(u,2*Math.abs(m-a/2))}}}return c.zoom=Math.min(24,Math.log2(Math.min(Math.max(1,o-s*2)/l,Math.max(1,a-s*2)/u))),c}function gh(t,e){const n=e-t;return n-360*Math.round(n/360)}function DT(t,e,n,i,r,s,o,a){const c=g=>g*g*(3-2*g),l=c(r),u=(g,b)=>g+(b-g)*l,f=g=>Math.log2(2*Math.PI*Math.min(s,o)*Xd*Math.max(.087,Math.cos(g*Math.PI/180))/(512*a)),h=u(t.latitude,e.latitude),d=u(t.zoom+(n==="globe"?f(t.latitude):0),e.zoom+(i==="globe"?f(e.latitude):0)),p=i==="mercator"?(r-.5)*2:(.5-r)*2,m=n===i?+(i==="mercator"):c(Math.max(0,Math.min(1,p)));return{camera:{longitude:t.longitude+gh(t.longitude,e.longitude)*l,latitude:h,zoom:n===i?u(t.zoom,e.zoom):d-f(h),bearing:t.bearing+gh(t.bearing,e.bearing)*l,pitch:u(t.pitch,e.pitch)},mercatorZoom:d,mercatorWeight:m}}class pr{constructor(e,n,i=!0,r){this.state=e,this.mode=n,this.wrapLongitude=i,this.cartesian=r,this.listeners=new Set,this.flightFrame=0;const s=r?.metersPerUnit;V(s===void 0||s>0&&Number.isFinite(s)&&Number.isFinite(1/s),"metersPerUnit and its reciprocal must be positive and finite"),this.setCameraState(e)}getCameraState(){return{...this.state}}setProjection(e){V(this.mode!=="cartesian","Cartesian views cannot switch to a geographic projection");const n=e==="globe"?"globe":"none";n===this.mode&&!this.finishFlight||(this.stopFlight(),this.mode=n,this.updateCamera({}))}setCameraState(e){this.stopFlight(),this.updateCamera(e)}flyTo({projection:e,duration:n=1800,...i},r){V(this.mode!=="cartesian","flyTo requires a built-in geographic view"),this.stopFlight();const s=this.mode==="globe"?"globe":"mercator",o=e??s,a=this.state,c={...a,...i},l=o==="globe"?90:85.05112878;c.latitude=Math.max(-l,Math.min(l,c.latitude)),c.pitch=Math.max(0,Math.min(85,c.pitch)),!this.wrapLongitude&&o==="mercator"&&(c.longitude=Math.max(-180,Math.min(180,c.longitude)));const u=performance.now();return new Promise(f=>{this.finishFlight=f;const h=d=>{const p=n>0?Math.min(1,(d-u)/n):1;if(p===1){this.stopFlight(!0),this.mode=o==="globe"?"globe":"none",this.updateCamera(c);return}const{camera:m,mercatorZoom:g,mercatorWeight:b}=DT(a,c,s,o,p,...r());this.mode=s===o&&o==="mercator"?"none":"globe",this.morph=b>0&&this.mode==="globe"?{mercatorZoom:g,mercatorWeight:b}:void 0,this.flightFrame=requestAnimationFrame(h),this.updateCamera(m)};n>0?this.flightFrame=requestAnimationFrame(h):h(u)})}destroy(){this.stopFlight(),this.listeners.clear()}stopFlight(e=!1){this.flightFrame&&cancelAnimationFrame(this.flightFrame),this.flightFrame=0,this.morph=void 0;const n=this.finishFlight;this.finishFlight=void 0,n?.(e)}updateCamera(e){const n={...this.state,...e};if(this.mode==="cartesian"){const i=this.cartesian?.maxBounds;if(i){const[[r,s],[o,a]]=i;n.longitude=Math.max(r,Math.min(o,n.longitude)),n.latitude=Math.max(s,Math.min(a,n.latitude))}}else{const i=this.mode==="globe"?90:85.05112878;n.latitude=Math.max(-i,Math.min(i,n.latitude))}this.mode==="none"&&!this.wrapLongitude&&(n.longitude=Math.max(-180,Math.min(180,n.longitude))),n.pitch=Math.max(0,Math.min(85,n.pitch)),this.state=n;for(const i of this.listeners)i(this.getCameraState())}createViewport(e,n,i,r=this.state){switch(this.mode){case"cartesian":return new Tv(r,e,n,i,this.cartesian?.metersPerUnit);case"globe":{const s=this.morph,o=s&&new sn({...r,zoom:s.mercatorZoom},e,n,i,this.wrapLongitude);return new Ft(r,e,n,i,o,s?.mercatorWeight,!!this.finishFlight)}case"none":return new sn(r,e,n,i,this.wrapLongitude)}}onCameraChange(e){this.listeners.add(e)}offCameraChange(e){this.listeners.delete(e)}}const bs={longitude:0,latitude:0,zoom:3,bearing:0,pitch:0};function UT(t){const e=t;return typeof e?.getCameraState=="function"&&typeof e?.onCameraChange=="function"}function yh(t){let e;return Vc(t)?e=new BT(t):Ed(t)?e=new PT(t):zy(t)?e=new NT(t):Cd(t)?e=new IT(t):e=new RT(t),{provider:e,instance:t,ownsProvider:!0}}async function VT(t,e){if(!e)return{provider:new pr(bs,"none"),instance:null,ownsProvider:!0,navigation:{}};if(UT(e))return{provider:e,instance:null,ownsProvider:!1};if(Da(e))return yh(e);if(typeof e=="function"){const n=await e(t);return V(Da(n),"Basemap factory must return a supported basemap instance"),yh(n)}if(e.type==="none"||e.type==="cartesian"||e.type==="globe")return{provider:new pr({longitude:e.center?.[0]??bs.longitude,latitude:e.center?.[1]??bs.latitude,zoom:e.zoom??(e.type==="none"?bs.zoom:0),bearing:e.bearing??0,pitch:e.pitch??0},e.type,e.type==="none"?e.wrapLongitude:void 0,e.type==="cartesian"?e:void 0),backgroundColor:e.type==="none"?e.backgroundColor:void 0,instance:null,ownsProvider:!0,navigation:e};V(!1,"Invalid map input: expected a basemap factory, instance, CameraProvider, or none/cartesian/globe config")}class Ml{constructor(e){this.host=document.createElement("div"),this.id=e.id,this.type=e.type,this.config={...e}}get options(){return this.config}update(e){const n=this.config;this.config={...n,...e,id:this.id,type:this.type},this.onUpdate(n)}destroy(){this.host.remove()}}const kT=`
.l7-ui { position: absolute; inset: 0; z-index: 1001; overflow: hidden; pointer-events: none; }
.l7-control-host { position: absolute; width: max-content; pointer-events: auto; }
.l7-control-toolbar { display: flex; gap: 6px; }
.l7-control-group, .l7-popup { border: 1px solid #d5dce4; border-radius: 5px; background: #fff; }
.l7-control-group { display: flex; width: max-content; overflow: hidden; }
.l7-control-host[data-direction='vertical'] :is(.l7-control-toolbar, .l7-control-group) { flex-direction: column; }
.l7-control-button { display: grid; place-items: center; box-sizing: border-box; min-width: 30px; height: 30px;
  padding: 0 6px; border: 0; color: #344252; background: #fff; font: 13px/1 system-ui, sans-serif;
  white-space: nowrap; cursor: pointer; }
.l7-control-button + .l7-control-button { border-left: 1px solid #e7ebf0; }
.l7-control-host[data-direction='vertical'] .l7-control-button + .l7-control-button {
  border-left: 0; border-top: 1px solid #e7ebf0; }
.l7-control-button:hover { background: #f1f5f9; }
.l7-control-button:active { background: #e2e8f0; }
.l7-control-button:focus-visible { outline: 2px solid #1764d5; outline-offset: -2px; }
.l7-control-button:disabled { opacity: 0.5; cursor: default; }
.l7-control-reset-icon { box-sizing: border-box; width: 13px; height: 13px; border: 1px solid currentColor;
  border-radius: 50%; background: radial-gradient(circle, currentColor 1.5px, transparent 1.5px); }
.l7-scale { position: absolute; box-sizing: border-box; width: var(--l7-scale-length); border: 1px solid currentColor;
  --l7-scale-background: rgba(255, 255, 255, 0.88);
  background: var(--l7-scale-background); color: #344252; text-align: center;
  font: 11px/14px system-ui, sans-serif; white-space: nowrap; }
.l7-scale[data-side='top'] { border-bottom: 0; }
.l7-scale[data-side='bottom'] { border-top: 0; }
.l7-scale:is([data-side='left'], [data-side='right']):not([hidden]) { display: grid; align-items: center;
  width: max-content; height: var(--l7-scale-length); border: 0; background: transparent; }
.l7-scale:is([data-side='left'], [data-side='right'])::before { content: ''; position: absolute;
  inset-block: 0; box-sizing: border-box; width: 6px; border: 1px solid currentColor; }
.l7-scale[data-side='left'] { padding-left: 8px; }
.l7-scale[data-side='left']::before { left: 0; border-right: 0; }
.l7-scale[data-side='right'] { padding-right: 8px; }
.l7-scale[data-side='right']::before { right: 0; border-left: 0; }
.l7-scale:is([data-side='left'], [data-side='right']) .l7-scale-label {
  writing-mode: vertical-rl; text-orientation: sideways;
  padding: 3px 0; border-radius: 2px; background: var(--l7-scale-background); }
.l7-scale[data-side='left'] .l7-scale-label { transform: rotate(180deg); }
.l7-popup { position: absolute; transform: translate(-50%, calc(-100% - 5px)); pointer-events: auto;
  align-items: flex-start; gap: 6px; padding: 5px 7px; color: #344252;
  font: 13px/24px system-ui, sans-serif; }
.l7-popup:not([hidden]) { display: flex; }
.l7-popup::after { content: ''; position: absolute; bottom: -4px; left: 50%; box-sizing: border-box;
  width: 8px; height: 8px; transform: translateX(-50%) rotate(45deg); pointer-events: none;
  border: solid #d5dce4; border-width: 0 1px 1px 0; background: #fff; }
.l7-popup-close { flex: none; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 3px;
  background: transparent; color: #6b7280; font: 14px/1 system-ui, sans-serif; cursor: pointer; }
.l7-popup-close:hover { background: #f1f5f9; }
.l7-popup-close:focus-visible { outline: 2px solid #1764d5; }
`;function bh(t){const e=document.createElement("div");e.className="l7-ui";const n=document.createElement("style");n.textContent=kT,e.append(n);for(const i of["pointerdown","mousedown","click","dblclick","contextmenu","touchstart","wheel"])e.addEventListener(i,r=>r.stopPropagation());return t.append(e),e}const cm={"top-left":[0,0],top:[50,0],"top-right":[100,0],"left-top":[0,0],left:[0,50],"left-bottom":[0,100],"right-top":[100,0],right:[100,50],"right-bottom":[100,100],"bottom-left":[0,100],bottom:[50,100],"bottom-right":[100,100]};function $T(t,e,n,i=!1){const{width:r,height:s,dpr:o,projection:a}=t,c=Math.min(e/10,(i?s:r)/o/4);if(!(c>0)||!Number.isFinite(c))return null;const l=[r/2,s/2],u=[...l];u[i?1:0]+=c*o;const f=t.unproject(l),h=t.unproject(u);if(![...f,...h].every(Number.isFinite))return null;let d;if(a==="cartesian"){const x=t.metersPerUnit;if(x===void 0)return null;d=Math.hypot(h[0]-f[0],h[1]-f[1])*x}else{const x=Math.PI/180,w=f[1]*x,T=h[1]*x,C=Math.sin((T-w)/2),L=Math.sin((h[0]-f[0])*x/2),P=C**2+Math.cos(w)*Math.cos(T)*L**2;d=2*63710088e-1*Math.asin(Math.sqrt(Math.min(1,Math.max(0,P))))}const p=d*e/c;if(!(p>0)||!Number.isFinite(p))return null;const m=n==="imperial"?p>=1609.344?1609.344:.3048:p>=1e3?1e3:1,g=n==="imperial"?m===1609.344?"mi":"ft":m===1e3?"km":"m",b=p/m,v=10**Math.floor(Math.log10(b)),y=b/v,_=(y>=5?5:y>=2?2:1)*v;return{length:e*_/b,label:`${Number(_.toPrecision(10))} ${g}`}}const GT=["zoom-in","zoom-out"];class zT extends Ml{constructor(e,n,i,r){super(i),this.map=e,this.toolbar=document.createElement("div"),this.builtInButtons={"zoom-in":{id:"zoom-in",label:"放大地图",icon:"+",onClick:({map:s})=>s.setZoom(s.getZoom()+1)},"zoom-out":{id:"zoom-out",label:"缩小地图",icon:"−",onClick:({map:s})=>s.setZoom(s.getZoom()-1)},"reset-view":{id:"reset-view",label:"重置视角",icon:"",iconClass:"l7-control-reset-icon",onClick:({map:s})=>s.setCamera(r)}},this.host.className="l7-control-host",this.toolbar.className="l7-control-toolbar",this.toolbar.setAttribute("role","group"),this.toolbar.setAttribute("aria-label","地图控件"),this.setButtons(i.buttons),this.place(),this.host.append(this.toolbar),n.append(this.host)}refresh(){}destroy(){this.buttonEvents?.abort(),super.destroy()}onUpdate(e){this.config.buttons!==e.buttons&&this.setButtons(this.config.buttons),this.place()}place(){const{position:e="top-right",offsetX:n=0,offsetY:i=0,visible:r=!0}=this.config,[s,o]=cm[e];this.host.dataset.direction=e.startsWith("left")||e.startsWith("right")?"vertical":"horizontal",this.host.style.left=`${s}%`,this.host.style.top=`${o}%`,this.host.style.transform=`translate(${-s}%, ${-o}%) translate(${n}px, ${i}px)`,this.host.hidden=!r||!this.toolbar.childElementCount}setButtons(e=GT){const n=e.every(s=>Array.isArray(s))?e:[e],i=new AbortController,r=n.filter(s=>s.length).map(s=>{const o=document.createElement("div");return o.className="l7-control-group",o.append(...s.map(a=>this.createButton(a,i.signal))),o});this.buttonEvents?.abort(),this.buttonEvents=i,this.toolbar.replaceChildren(...r)}createButton(e,n){const i=typeof e=="string"?this.builtInButtons[e]:void 0,r=i??e,{icon:s,label:o}=r,a=document.createElement("button");a.className="l7-control-button",a.type="button",a.title=o,a.setAttribute("aria-label",o),a.dataset.action=r.id;const c=document.createElement("span");return c.setAttribute("aria-hidden","true"),i?.iconClass&&(c.className=i.iconClass),c.append(s),a.append(c),i&&(a.disabled=!this.map.canSetCamera()),a.addEventListener("click",l=>{r.onClick({map:this.map,event:l})},{signal:n}),a}}class vh extends Ml{constructor(e,n,i){super(i),this.map=e,this.content=document.createElement("div"),this.close=document.createElement("button"),this.events=new AbortController,this.host.className="l7-popup",this.content.className="l7-popup-content",this.close.className="l7-popup-close",this.close.type="button",this.close.setAttribute("aria-label","关闭弹窗"),this.close.textContent="×",this.close.addEventListener("click",()=>this.update({visible:!1}),{signal:this.events.signal}),this.host.append(this.content,this.close),n.append(this.host),this.setContent(),this.place()}onUpdate(e){this.config.content!==e.content&&this.setContent(),this.place()}refresh(){this.place()}place(){const{coordinates:e,visible:n=!0,closeButton:i=!0,offsetX:r=0,offsetY:s=0}=this.config,o=this.map.project(e);this.host.hidden=!n||!o,this.host.style.pointerEvents=this.config.interactive===!1?"none":"",this.close.hidden=!i,o&&(this.host.style.left=`${o[0]+r}px`,this.host.style.top=`${o[1]+s}px`)}destroy(){this.events.abort(),super.destroy()}setContent(){this.content.replaceChildren(this.config.content)}}class HT extends Ml{constructor(e,n,i){super(n),this.viewport=i,this.label=document.createElement("span"),this.host.className="l7-scale",this.label.className="l7-scale-label",this.host.append(this.label),e.append(this.host),this.refresh(i)}onUpdate(){this.refresh(this.viewport)}refresh(e){this.viewport=e;const{visible:n=!0,position:i="bottom-left",offsetX:r=0,offsetY:s=0,maxWidth:o=100,unit:a="metric"}=this.config,[c]=i.split("-"),l=c==="left"||c==="right",[u,f]=cm[i];this.host.dataset.side=c,this.host.style.left=`${u}%`,this.host.style.top=`${f}%`,this.host.style.transform=`translate(${-u}%, ${-f}%) translate(${r}px, ${s}px)`;const h=$T(e,o,a,l);this.host.hidden=!n||!h,h&&(this.host.style.setProperty("--l7-scale-length",`${h.length}px`),this.label.textContent=h.label)}}function jT(t,e,n){const[i,r,s,o]=t,[a,c,l,u]=e.subarray(n*4,n*4+4),f=a+(i+s)/2*l-(r+o)/2*u,h=c+(i+s)/2*u+(r+o)/2*l,d=(s-i)/2*Math.abs(l)+(o-r)/2*Math.abs(u),p=(s-i)/2*Math.abs(u)+(o-r)/2*Math.abs(l);return[f-d,h-p,f+d,h+p]}function WT(t,e,n){return t.split(/\r\n?|\n/).flatMap(i=>{if(e===1/0)return[i];const r=[];let s="",o=0,a="";const c=()=>{r.push(s),s="",o=0},l=u=>[...u].reduce((f,h)=>f+n(h),0);for(const u of i.match(/\S+|\s+/g)??[]){if(/^\s/.test(u)){a=u;continue}const f=l(u);s&&o+l(a)+f>e&&c(),s&&(s+=a,o+=l(a)),a="";for(const h of u){const d=n(h);s&&o+d>e&&c(),s+=h,o+=d}}return r.push(s),r})}function KT(t,e,n,i){const r=[],s=lm(i);for(const o of n){const a=e[o];if(!a)continue;const c=hc([t[o*2],t[o*2+1]],a,i);c&&s([c])&&(r[o]=a)}return r}function hc(t,e,n){const i=[t[0],t[1]];if((n.projectDepth?.(i)??0)>1)return;const[r,s]=n.project(i),o=r/n.dpr,a=s/n.dpr;if(Number.isFinite(o+a))return[o+e[0]-1,a+e[1]-1,o+e[2]+1,a+e[3]+1]}function lm(t){const e=t.width/t.dpr,n=t.height/t.dpr,i=32,r=Math.ceil(e/i)+1,s=new Map;return o=>{const a=[];for(const c of o){const[l,u,f,h]=c;if(!(f<0||h<0||l>e||u>n))for(let d=Math.floor(Math.max(0,u)/i);d<=Math.floor(Math.min(n,h)/i);d++)for(let p=Math.floor(Math.max(0,l)/i);p<=Math.floor(Math.min(e,f)/i);p++){const m=d*r+p;if(s.get(m)?.some(([g,b,v,y])=>l<v&&f>g&&u<y&&h>b))return!1;a.push([m,c])}}for(const[c,l]of a){const u=s.get(c);u?u.push(l):s.set(c,[l])}return a.length>0}}function qT(t,e){const n=new Map,i=new Map;for(const r of t){if(!r.getCollisionSymbols)continue;i.set(r,new Map);const s=r.collisionGroup??r,o=n.get(s)??new Map;n.set(s,o);for(const{index:a,position:c,bounds:l,alternatives:u,priority:f,featureId:h}of r.getCollisionSymbols(e)){const d=hc(c,l,e);if(!d)continue;const p=r.collisionGroup!==void 0&&h!==void 0?JSON.stringify([h,...c]):JSON.stringify([r.id,a]),m=o.get(p)??{priority:f,symbols:[]};o.set(p,m),m.priority=Math.max(f,m.priority);const g=[d,...(u??[]).map(b=>hc(c,b,e))];m.symbols.push({layer:r,index:a,boxes:g})}}for(const r of n.values()){const s=lm(e);for(const{symbols:o}of[...r.values()].sort((a,c)=>c.priority-a.priority)){const a=Math.max(...o.map(({boxes:c})=>c.length));for(let c=0;c<a;c++)if(s(o.map(({boxes:l})=>l[c]??l[0]))){for(const l of o)i.get(l.layer).set(l.index,c<l.boxes.length?c:0);break}}}for(const[r,s]of i)r.applyCollisionSymbols?.(s,e)}function dc(t,e,n,i,r){let s=null,o=1/0;for(let a=0;a<e.length;a++){const c=e[a];if(!c)continue;const l=[t[a*2],t[a*2+1]];if((i.projectDepth?.(l)??0)>1)continue;const[u,f]=i.project(l),h=a*4,d=(n[0]-u)/i.dpr-(r?.[h]??0),p=(n[1]-f)/i.dpr-(r?.[h+1]??0),m=r?.[h+2]??1,g=r?.[h+3]??0,b=m*d+g*p,v=-g*d+m*p,y=d*d+p*p;b>=c[0]&&v>=c[1]&&b<=c[2]&&v<=c[3]&&y<o&&(s=a,o=y)}return s}class Tl{constructor(e){this.render=e,this.frameId=0,this.destroyed=!1,this.invalidate=()=>{this.destroyed||this.frameId||(this.frameId=requestAnimationFrame(this.flush))},this.flush=()=>{this.frameId=0,this.destroyed||this.render()}}renderNow(){this.destroyed||(this.frameId&&cancelAnimationFrame(this.frameId),this.frameId=0,this.render())}destroy(){this.destroyed||(this.destroyed=!0,this.frameId&&cancelAnimationFrame(this.frameId),this.frameId=0)}}function XT(t){const e=typeof t=="string"?document.getElementById(t)??document.querySelector(t):t;return V(e instanceof HTMLElement,"container must reference an existing HTML element"),e}function Bs(t,e,n){const i=e.getBoundingClientRect();return[(t.clientX-i.left)*(n.width/i.width),(t.clientY-i.top)*(n.height/i.height)]}function pc(t,e){const n=t instanceof Element&&t.closest(".l7-ui, [data-l7-no-gesture], button, input, select, textarea, a[href], [contenteditable]");return!!(n&&n!==e&&e.contains(n))}const _h=new TextDecoder("utf-8"),um=_h.decode.bind(_h),YT=new TextEncoder,Oi=t=>YT.encode(t),Dn=t=>typeof t=="function",fm=t=>t!=null&&Object(t)===t,ZT=t=>fm(t)&&"done"in t&&"value"in t,JT=t=>fm(t)&&Dn(t.clear)&&Dn(t.bytes)&&Dn(t.position)&&Dn(t.setPosition)&&Dn(t.capacity)&&Dn(t.getBufferIdentifier)&&Dn(t.createLong),QT=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:ArrayBuffer;function eA(t,e,n=0,i=e.byteLength){const r=t.byteLength,s=new Uint8Array(t.buffer,t.byteOffset,r),o=new Uint8Array(e.buffer,e.byteOffset,Math.min(i,r));return s.set(o,n),t}function Ke(t,e){let n=ZT(e)?e.value:e;return n instanceof t?t===Uint8Array?new t(n.buffer,n.byteOffset,n.byteLength):n:n?(typeof n=="string"&&(n=Oi(n)),n instanceof ArrayBuffer?new t(n):n instanceof QT?new t(n):JT(n)?Ke(t,n.bytes()):ArrayBuffer.isView(n)?n.byteLength<=0?new t(0):new t(n.buffer,n.byteOffset,n.byteLength/t.BYTES_PER_ELEMENT):t.from(n)):new t(0)}const er=t=>Ke(Int32Array,t),pa=t=>Ke(BigInt64Array,t),Ae=t=>Ke(Uint8Array,t);function tA(t,e){let n=0;const i=t.length;if(i!==e.length)return!1;if(i>0)do if(t[n]!==e[n])return!1;while(++n<i);return!0}var mc;(function(t){t[t.V1=0]="V1",t[t.V2=1]="V2",t[t.V3=2]="V3",t[t.V4=3]="V4",t[t.V5=4]="V5"})(mc||(mc={}));var on;(function(t){t[t.Sparse=0]="Sparse",t[t.Dense=1]="Dense"})(on||(on={}));var ht;(function(t){t[t.HALF=0]="HALF",t[t.SINGLE=1]="SINGLE",t[t.DOUBLE=2]="DOUBLE"})(ht||(ht={}));var Pn;(function(t){t[t.DAY=0]="DAY",t[t.MILLISECOND=1]="MILLISECOND"})(Pn||(Pn={}));var fe;(function(t){t[t.SECOND=0]="SECOND",t[t.MILLISECOND=1]="MILLISECOND",t[t.MICROSECOND=2]="MICROSECOND",t[t.NANOSECOND=3]="NANOSECOND"})(fe||(fe={}));var Ot;(function(t){t[t.YEAR_MONTH=0]="YEAR_MONTH",t[t.DAY_TIME=1]="DAY_TIME",t[t.MONTH_DAY_NANO=2]="MONTH_DAY_NANO"})(Ot||(Ot={}));var S;(function(t){t[t.NONE=0]="NONE",t[t.Null=1]="Null",t[t.Int=2]="Int",t[t.Float=3]="Float",t[t.Binary=4]="Binary",t[t.Utf8=5]="Utf8",t[t.Bool=6]="Bool",t[t.Decimal=7]="Decimal",t[t.Date=8]="Date",t[t.Time=9]="Time",t[t.Timestamp=10]="Timestamp",t[t.Interval=11]="Interval",t[t.List=12]="List",t[t.Struct=13]="Struct",t[t.Union=14]="Union",t[t.FixedSizeBinary=15]="FixedSizeBinary",t[t.FixedSizeList=16]="FixedSizeList",t[t.Map=17]="Map",t[t.Duration=18]="Duration",t[t.LargeBinary=19]="LargeBinary",t[t.LargeUtf8=20]="LargeUtf8",t[t.LargeList=21]="LargeList",t[t.BinaryView=23]="BinaryView",t[t.Utf8View=24]="Utf8View",t[t.Dictionary=-1]="Dictionary",t[t.Int8=-2]="Int8",t[t.Int16=-3]="Int16",t[t.Int32=-4]="Int32",t[t.Int64=-5]="Int64",t[t.Uint8=-6]="Uint8",t[t.Uint16=-7]="Uint16",t[t.Uint32=-8]="Uint32",t[t.Uint64=-9]="Uint64",t[t.Float16=-10]="Float16",t[t.Float32=-11]="Float32",t[t.Float64=-12]="Float64",t[t.DateDay=-13]="DateDay",t[t.DateMillisecond=-14]="DateMillisecond",t[t.TimestampSecond=-15]="TimestampSecond",t[t.TimestampMillisecond=-16]="TimestampMillisecond",t[t.TimestampMicrosecond=-17]="TimestampMicrosecond",t[t.TimestampNanosecond=-18]="TimestampNanosecond",t[t.TimeSecond=-19]="TimeSecond",t[t.TimeMillisecond=-20]="TimeMillisecond",t[t.TimeMicrosecond=-21]="TimeMicrosecond",t[t.TimeNanosecond=-22]="TimeNanosecond",t[t.DenseUnion=-23]="DenseUnion",t[t.SparseUnion=-24]="SparseUnion",t[t.IntervalDayTime=-25]="IntervalDayTime",t[t.IntervalYearMonth=-26]="IntervalYearMonth",t[t.DurationSecond=-27]="DurationSecond",t[t.DurationMillisecond=-28]="DurationMillisecond",t[t.DurationMicrosecond=-29]="DurationMicrosecond",t[t.DurationNanosecond=-30]="DurationNanosecond",t[t.IntervalMonthDayNano=-31]="IntervalMonthDayNano"})(S||(S={}));var Vt;(function(t){t[t.OFFSET=0]="OFFSET",t[t.DATA=1]="DATA",t[t.VALIDITY=2]="VALIDITY",t[t.TYPE=3]="TYPE"})(Vt||(Vt={}));const nA=void 0;function qn(t){if(t===null)return"null";if(t===nA)return"undefined";switch(typeof t){case"number":return`${t}`;case"bigint":return`${t}`;case"string":return`"${t}"`}return typeof t[Symbol.toPrimitive]=="function"?t[Symbol.toPrimitive]("string"):ArrayBuffer.isView(t)?t instanceof BigInt64Array||t instanceof BigUint64Array?`[${[...t].map(e=>qn(e))}]`:`[${t}]`:ArrayBuffer.isView(t)?`[${t}]`:JSON.stringify(t,(e,n)=>typeof n=="bigint"?`${n}`:n)}function nt(t){if(typeof t=="bigint"&&(t<Number.MIN_SAFE_INTEGER||t>Number.MAX_SAFE_INTEGER))throw new TypeError(`${t} is not safe to convert to a number.`);return Number(t)}function hm(t,e){return nt(t/e)+nt(t%e)/nt(e)}const iA=Symbol.for("isArrowBigNum");function jt(t,...e){return e.length===0?Object.setPrototypeOf(Ke(this.TypedArray,t),this.constructor.prototype):Object.setPrototypeOf(new this.TypedArray(t,...e),this.constructor.prototype)}jt.prototype[iA]=!0;jt.prototype.toJSON=function(){return`"${Ar(this)}"`};jt.prototype.valueOf=function(t){return dm(this,t)};jt.prototype.toString=function(){return Ar(this)};jt.prototype[Symbol.toPrimitive]=function(t="default"){switch(t){case"number":return dm(this);case"string":return Ar(this);case"default":return oA(this)}return Ar(this)};function yi(...t){return jt.apply(this,t)}function bi(...t){return jt.apply(this,t)}function Tr(...t){return jt.apply(this,t)}Object.setPrototypeOf(yi.prototype,Object.create(Int32Array.prototype));Object.setPrototypeOf(bi.prototype,Object.create(Uint32Array.prototype));Object.setPrototypeOf(Tr.prototype,Object.create(Uint32Array.prototype));Object.assign(yi.prototype,jt.prototype,{constructor:yi,signed:!0,TypedArray:Int32Array,BigIntArray:BigInt64Array});Object.assign(bi.prototype,jt.prototype,{constructor:bi,signed:!1,TypedArray:Uint32Array,BigIntArray:BigUint64Array});Object.assign(Tr.prototype,jt.prototype,{constructor:Tr,signed:!0,TypedArray:Uint32Array,BigIntArray:BigUint64Array});const rA=BigInt(4294967296)*BigInt(4294967296),sA=rA-BigInt(1);function dm(t,e){const{buffer:n,byteOffset:i,byteLength:r,signed:s}=t,o=new BigUint64Array(n,i,r/8),a=s&&o.at(-1)&BigInt(1)<<BigInt(63);let c=BigInt(0),l=0;if(a){for(const u of o)c|=(u^sA)*(BigInt(1)<<BigInt(64*l++));c*=BigInt(-1),c-=BigInt(1)}else for(const u of o)c|=u*(BigInt(1)<<BigInt(64*l++));if(typeof e=="number"&&e>0){const u=BigInt("1".padEnd(e+1,"0")),f=c/u,h=a?-(c%u):c%u,d=nt(f),p=`${h}`.padStart(e,"0");return+`${a&&d===0?"-":""}${d}.${p}`}return nt(c)}function Ar(t){if(t.byteLength===8)return`${new t.BigIntArray(t.buffer,t.byteOffset,1)[0]}`;if(!t.signed)return ma(t);let e=new Uint16Array(t.buffer,t.byteOffset,t.byteLength/2);if(new Int16Array([e.at(-1)])[0]>=0)return ma(t);e=e.slice();let i=1;for(let s=0;s<e.length;s++){const o=e[s],a=~o+i;e[s]=a,i&=o===0?1:0}return`-${ma(e)}`}function oA(t){return t.byteLength===8?new t.BigIntArray(t.buffer,t.byteOffset,1)[0]:Ar(t)}function ma(t){let e="";const n=new Uint32Array(2);let i=new Uint16Array(t.buffer,t.byteOffset,t.byteLength/2);const r=new Uint32Array((i=new Uint16Array(i).reverse()).buffer);let s=-1;const o=i.length-1;do{for(n[0]=i[s=0];s<o;)i[s++]=n[1]=n[0]/10,n[0]=(n[0]-n[1]*10<<16)+i[s];i[s]=n[1]=n[0]/10,n[0]=n[0]-n[1]*10,e=`${n[0]}${e}`}while(r[0]||r[1]||r[2]||r[3]);return e??"0"}class Al{static new(e,n){switch(n){case!0:return new yi(e);case!1:return new bi(e)}switch(e.constructor){case Int8Array:case Int16Array:case Int32Array:case BigInt64Array:return new yi(e)}return e.byteLength===16?new Tr(e):new bi(e)}static signed(e){return new yi(e)}static unsigned(e){return new bi(e)}static decimal(e){return new Tr(e)}constructor(e,n){return Al.new(e,n)}}var pm,mm,gm,ym,bm,vm,_m,xm,Sm,wm,Mm,Tm,Am,Cm,Im,Em,Lm,Rm,Pm,Nm,Bm,Om,Fm,Dm,Um;const Vm=Symbol.for("apache-arrow/DataType");class re{static isDataType(e){return e?.[Vm]===!0}static isNull(e){return e?.typeId===S.Null}static isInt(e){return e?.typeId===S.Int}static isFloat(e){return e?.typeId===S.Float}static isBinary(e){return e?.typeId===S.Binary}static isBinaryView(e){return e?.typeId===S.BinaryView}static isLargeBinary(e){return e?.typeId===S.LargeBinary}static isUtf8(e){return e?.typeId===S.Utf8}static isUtf8View(e){return e?.typeId===S.Utf8View}static isLargeUtf8(e){return e?.typeId===S.LargeUtf8}static isBool(e){return e?.typeId===S.Bool}static isDecimal(e){return e?.typeId===S.Decimal}static isDate(e){return e?.typeId===S.Date}static isTime(e){return e?.typeId===S.Time}static isTimestamp(e){return e?.typeId===S.Timestamp}static isInterval(e){return e?.typeId===S.Interval}static isDuration(e){return e?.typeId===S.Duration}static isList(e){return e?.typeId===S.List}static isLargeList(e){return e?.typeId===S.LargeList}static isStruct(e){return e?.typeId===S.Struct}static isUnion(e){return e?.typeId===S.Union}static isFixedSizeBinary(e){return e?.typeId===S.FixedSizeBinary}static isFixedSizeList(e){return e?.typeId===S.FixedSizeList}static isMap(e){return e?.typeId===S.Map}static isDictionary(e){return e?.typeId===S.Dictionary}static isDenseUnion(e){return re.isUnion(e)&&e.mode===on.Dense}static isSparseUnion(e){return re.isUnion(e)&&e.mode===on.Sparse}constructor(e){this.typeId=e}}pm=Symbol.toStringTag;re[pm]=(t=>(t.children=null,t.ArrayType=Array,t.OffsetArrayType=Int32Array,t[Vm]=!0,t[Symbol.toStringTag]="DataType"))(re.prototype);class Cr extends re{constructor(){super(S.Null)}toString(){return"Null"}}mm=Symbol.toStringTag;Cr[mm]=(t=>t[Symbol.toStringTag]="Null")(Cr.prototype);class an extends re{constructor(e,n){super(S.Int),this.isSigned=e,this.bitWidth=n}get ArrayType(){switch(this.bitWidth){case 8:return this.isSigned?Int8Array:Uint8Array;case 16:return this.isSigned?Int16Array:Uint16Array;case 32:return this.isSigned?Int32Array:Uint32Array;case 64:return this.isSigned?BigInt64Array:BigUint64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}toString(){return`${this.isSigned?"I":"Ui"}nt${this.bitWidth}`}}gm=Symbol.toStringTag;an[gm]=(t=>(t.isSigned=null,t.bitWidth=null,t[Symbol.toStringTag]="Int"))(an.prototype);class km extends an{constructor(){super(!0,8)}get ArrayType(){return Int8Array}}class $m extends an{constructor(){super(!0,16)}get ArrayType(){return Int16Array}}class Cl extends an{constructor(){super(!0,32)}get ArrayType(){return Int32Array}}class Il extends an{constructor(){super(!0,64)}get ArrayType(){return BigInt64Array}}class Gm extends an{constructor(){super(!1,8)}get ArrayType(){return Uint8Array}}class zm extends an{constructor(){super(!1,16)}get ArrayType(){return Uint16Array}}class Hm extends an{constructor(){super(!1,32)}get ArrayType(){return Uint32Array}}class jm extends an{constructor(){super(!1,64)}get ArrayType(){return BigUint64Array}}Object.defineProperty(km.prototype,"ArrayType",{value:Int8Array});Object.defineProperty($m.prototype,"ArrayType",{value:Int16Array});Object.defineProperty(Cl.prototype,"ArrayType",{value:Int32Array});Object.defineProperty(Il.prototype,"ArrayType",{value:BigInt64Array});Object.defineProperty(Gm.prototype,"ArrayType",{value:Uint8Array});Object.defineProperty(zm.prototype,"ArrayType",{value:Uint16Array});Object.defineProperty(Hm.prototype,"ArrayType",{value:Uint32Array});Object.defineProperty(jm.prototype,"ArrayType",{value:BigUint64Array});class Zs extends re{constructor(e){super(S.Float),this.precision=e}get ArrayType(){switch(this.precision){case ht.HALF:return Uint16Array;case ht.SINGLE:return Float32Array;case ht.DOUBLE:return Float64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}toString(){return`Float${this.precision<<5||16}`}}ym=Symbol.toStringTag;Zs[ym]=(t=>(t.precision=null,t[Symbol.toStringTag]="Float"))(Zs.prototype);class Wm extends Zs{constructor(){super(ht.SINGLE)}}class kr extends Zs{constructor(){super(ht.DOUBLE)}}Object.defineProperty(Wm.prototype,"ArrayType",{value:Float32Array});Object.defineProperty(kr.prototype,"ArrayType",{value:Float64Array});class xh extends re{constructor(){super(S.Binary)}toString(){return"Binary"}}bm=Symbol.toStringTag;xh[bm]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Binary"))(xh.prototype);class xe extends re{constructor(){super(S.BinaryView)}toString(){return"BinaryView"}}vm=Symbol.toStringTag;xe.ELEMENT_WIDTH=16;xe.INLINE_CAPACITY=12;xe.LENGTH_OFFSET=0;xe.INLINE_OFFSET=4;xe.BUFFER_INDEX_OFFSET=8;xe.BUFFER_OFFSET_OFFSET=12;xe[vm]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="BinaryView"))(xe.prototype);class Sh extends re{constructor(){super(S.LargeBinary)}toString(){return"LargeBinary"}}_m=Symbol.toStringTag;Sh[_m]=(t=>(t.ArrayType=Uint8Array,t.OffsetArrayType=BigInt64Array,t[Symbol.toStringTag]="LargeBinary"))(Sh.prototype);class gc extends re{constructor(){super(S.Utf8)}toString(){return"Utf8"}}xm=Symbol.toStringTag;gc[xm]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Utf8"))(gc.prototype);class Ir extends re{constructor(){super(S.Utf8View)}toString(){return"Utf8View"}}Sm=Symbol.toStringTag;Ir.ELEMENT_WIDTH=xe.ELEMENT_WIDTH;Ir.INLINE_CAPACITY=xe.INLINE_CAPACITY;Ir[Sm]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Utf8View"))(Ir.prototype);class wh extends re{constructor(){super(S.LargeUtf8)}toString(){return"LargeUtf8"}}wm=Symbol.toStringTag;wh[wm]=(t=>(t.ArrayType=Uint8Array,t.OffsetArrayType=BigInt64Array,t[Symbol.toStringTag]="LargeUtf8"))(wh.prototype);class yc extends re{constructor(){super(S.Bool)}toString(){return"Bool"}}Mm=Symbol.toStringTag;yc[Mm]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Bool"))(yc.prototype);class Mh extends re{constructor(e,n,i=128){super(S.Decimal),this.scale=e,this.precision=n,this.bitWidth=i}toString(){return`Decimal[${this.precision}e${this.scale>0?"+":""}${this.scale}]`}}Tm=Symbol.toStringTag;Mh[Tm]=(t=>(t.scale=null,t.precision=null,t.ArrayType=Uint32Array,t[Symbol.toStringTag]="Decimal"))(Mh.prototype);class Th extends re{constructor(e){super(S.Date),this.unit=e}toString(){return`Date${(this.unit+1)*32}<${Pn[this.unit]}>`}get ArrayType(){return this.unit===Pn.DAY?Int32Array:BigInt64Array}}Am=Symbol.toStringTag;Th[Am]=(t=>(t.unit=null,t[Symbol.toStringTag]="Date"))(Th.prototype);class Ah extends re{constructor(e,n){super(S.Time),this.unit=e,this.bitWidth=n}toString(){return`Time${this.bitWidth}<${fe[this.unit]}>`}get ArrayType(){switch(this.bitWidth){case 32:return Int32Array;case 64:return BigInt64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}}Cm=Symbol.toStringTag;Ah[Cm]=(t=>(t.unit=null,t.bitWidth=null,t[Symbol.toStringTag]="Time"))(Ah.prototype);class bc extends re{constructor(e,n){super(S.Timestamp),this.unit=e,this.timezone=n}toString(){return`Timestamp<${fe[this.unit]}${this.timezone?`, ${this.timezone}`:""}>`}}Im=Symbol.toStringTag;bc[Im]=(t=>(t.unit=null,t.timezone=null,t.ArrayType=BigInt64Array,t[Symbol.toStringTag]="Timestamp"))(bc.prototype);class aA extends bc{constructor(e){super(fe.MILLISECOND,e)}}class Ch extends re{constructor(e){super(S.Interval),this.unit=e}toString(){return`Interval<${Ot[this.unit]}>`}}Em=Symbol.toStringTag;Ch[Em]=(t=>(t.unit=null,t.ArrayType=Int32Array,t[Symbol.toStringTag]="Interval"))(Ch.prototype);class Ih extends re{constructor(e){super(S.Duration),this.unit=e}toString(){return`Duration<${fe[this.unit]}>`}}Lm=Symbol.toStringTag;Ih[Lm]=(t=>(t.unit=null,t.ArrayType=BigInt64Array,t[Symbol.toStringTag]="Duration"))(Ih.prototype);class Ht extends re{constructor(e){super(S.List),this.children=[e]}toString(){return`List<${this.valueType}>`}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}}Rm=Symbol.toStringTag;Ht[Rm]=(t=>(t.children=null,t[Symbol.toStringTag]="List"))(Ht.prototype);class vc extends re{constructor(e){super(S.LargeList),this.children=[e]}toString(){return`LargeList<${this.valueType}>`}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}}Pm=Symbol.toStringTag;vc[Pm]=(t=>(t.children=null,t.OffsetArrayType=BigInt64Array,t[Symbol.toStringTag]="LargeList"))(vc.prototype);class Ct extends re{constructor(e){super(S.Struct),this.children=e}toString(){return`Struct<{${this.children.map(e=>`${e.name}:${e.type}`).join(", ")}}>`}}Nm=Symbol.toStringTag;Ct[Nm]=(t=>(t.children=null,t[Symbol.toStringTag]="Struct"))(Ct.prototype);class _c extends re{constructor(e,n,i){super(S.Union),this.mode=e,this.children=i,this.typeIds=n=Int32Array.from(n),this.typeIdToChildIndex=n.reduce((r,s,o)=>(r[s]=o)&&r||r,Object.create(null))}toString(){return`${this[Symbol.toStringTag]}<${this.children.map(e=>`${e.type}`).join(" | ")}>`}}Bm=Symbol.toStringTag;_c[Bm]=(t=>(t.mode=null,t.typeIds=null,t.children=null,t.typeIdToChildIndex=null,t.ArrayType=Int8Array,t[Symbol.toStringTag]="Union"))(_c.prototype);class Eh extends re{constructor(e){super(S.FixedSizeBinary),this.byteWidth=e}toString(){return`FixedSizeBinary[${this.byteWidth}]`}}Om=Symbol.toStringTag;Eh[Om]=(t=>(t.byteWidth=null,t.ArrayType=Uint8Array,t[Symbol.toStringTag]="FixedSizeBinary"))(Eh.prototype);class cn extends re{constructor(e,n){super(S.FixedSizeList),this.listSize=e,this.children=[n]}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}toString(){return`FixedSizeList[${this.listSize}]<${this.valueType}>`}}Fm=Symbol.toStringTag;cn[Fm]=(t=>(t.children=null,t.listSize=null,t[Symbol.toStringTag]="FixedSizeList"))(cn.prototype);class xc extends re{constructor(e,n=!1){var i,r,s;if(super(S.Map),this.children=[e],this.keysSorted=n,e&&(e.name="entries",!((i=e?.type)===null||i===void 0)&&i.children)){const o=(r=e?.type)===null||r===void 0?void 0:r.children[0];o&&(o.name="key");const a=(s=e?.type)===null||s===void 0?void 0:s.children[1];a&&(a.name="value")}}get keyType(){return this.children[0].type.children[0].type}get valueType(){return this.children[0].type.children[1].type}get childType(){return this.children[0].type}toString(){return`Map<{${this.children[0].type.children.map(e=>`${e.name}:${e.type}`).join(", ")}}>`}}Dm=Symbol.toStringTag;xc[Dm]=(t=>(t.children=null,t.keysSorted=null,t[Symbol.toStringTag]="Map_"))(xc.prototype);const cA=(t=>()=>++t)(-1);class Js extends re{constructor(e,n,i,r){super(S.Dictionary),this.indices=n,this.dictionary=e,this.isOrdered=r||!1,this.id=i==null?cA():nt(i)}get children(){return this.dictionary.children}get valueType(){return this.dictionary}get ArrayType(){return this.dictionary.ArrayType}toString(){return`Dictionary<${this.indices}, ${this.dictionary}>`}}Um=Symbol.toStringTag;Js[Um]=(t=>(t.id=null,t.indices=null,t.isOrdered=null,t.dictionary=null,t[Symbol.toStringTag]="Dictionary"))(Js.prototype);function Zt(t){const e=t;switch(t.typeId){case S.Decimal:return t.bitWidth/32;case S.Interval:return e.unit===Ot.MONTH_DAY_NANO?4:1+e.unit;case S.BinaryView:case S.Utf8View:return 16;case S.FixedSizeList:return e.listSize;case S.FixedSizeBinary:return e.byteWidth;default:return 1}}class de{visitMany(e,...n){return e.map((i,r)=>this.visit(i,...n.map(s=>s[r])))}visit(...e){return this.getVisitFn(e[0],!1).apply(this,e)}getVisitFn(e,n=!0){return lA(this,e,n)}getVisitFnByTypeId(e,n=!0){return ci(this,e,n)}visitNull(e,...n){return null}visitBool(e,...n){return null}visitInt(e,...n){return null}visitFloat(e,...n){return null}visitUtf8(e,...n){return null}visitLargeUtf8(e,...n){return null}visitUtf8View(e,...n){return null}visitBinary(e,...n){return null}visitLargeBinary(e,...n){return null}visitBinaryView(e,...n){return null}visitFixedSizeBinary(e,...n){return null}visitDate(e,...n){return null}visitTimestamp(e,...n){return null}visitTime(e,...n){return null}visitDecimal(e,...n){return null}visitList(e,...n){return null}visitLargeList(e,...n){return null}visitStruct(e,...n){return null}visitUnion(e,...n){return null}visitDictionary(e,...n){return null}visitInterval(e,...n){return null}visitDuration(e,...n){return null}visitFixedSizeList(e,...n){return null}visitMap(e,...n){return null}}function lA(t,e,n=!0){return typeof e=="number"?ci(t,e,n):typeof e=="string"&&e in S?ci(t,S[e],n):e&&e instanceof re?ci(t,Lh(e),n):e?.type&&e.type instanceof re?ci(t,Lh(e.type),n):ci(t,S.NONE,n)}function ci(t,e,n=!0){let i=null;switch(e){case S.Null:i=t.visitNull;break;case S.Bool:i=t.visitBool;break;case S.Int:i=t.visitInt;break;case S.Int8:i=t.visitInt8||t.visitInt;break;case S.Int16:i=t.visitInt16||t.visitInt;break;case S.Int32:i=t.visitInt32||t.visitInt;break;case S.Int64:i=t.visitInt64||t.visitInt;break;case S.Uint8:i=t.visitUint8||t.visitInt;break;case S.Uint16:i=t.visitUint16||t.visitInt;break;case S.Uint32:i=t.visitUint32||t.visitInt;break;case S.Uint64:i=t.visitUint64||t.visitInt;break;case S.Float:i=t.visitFloat;break;case S.Float16:i=t.visitFloat16||t.visitFloat;break;case S.Float32:i=t.visitFloat32||t.visitFloat;break;case S.Float64:i=t.visitFloat64||t.visitFloat;break;case S.Utf8:i=t.visitUtf8;break;case S.LargeUtf8:i=t.visitLargeUtf8;break;case S.Utf8View:i=t.visitUtf8View||t.visitUtf8;break;case S.Binary:i=t.visitBinary;break;case S.LargeBinary:i=t.visitLargeBinary;break;case S.BinaryView:i=t.visitBinaryView||t.visitBinary;break;case S.FixedSizeBinary:i=t.visitFixedSizeBinary;break;case S.Date:i=t.visitDate;break;case S.DateDay:i=t.visitDateDay||t.visitDate;break;case S.DateMillisecond:i=t.visitDateMillisecond||t.visitDate;break;case S.Timestamp:i=t.visitTimestamp;break;case S.TimestampSecond:i=t.visitTimestampSecond||t.visitTimestamp;break;case S.TimestampMillisecond:i=t.visitTimestampMillisecond||t.visitTimestamp;break;case S.TimestampMicrosecond:i=t.visitTimestampMicrosecond||t.visitTimestamp;break;case S.TimestampNanosecond:i=t.visitTimestampNanosecond||t.visitTimestamp;break;case S.Time:i=t.visitTime;break;case S.TimeSecond:i=t.visitTimeSecond||t.visitTime;break;case S.TimeMillisecond:i=t.visitTimeMillisecond||t.visitTime;break;case S.TimeMicrosecond:i=t.visitTimeMicrosecond||t.visitTime;break;case S.TimeNanosecond:i=t.visitTimeNanosecond||t.visitTime;break;case S.Decimal:i=t.visitDecimal;break;case S.List:i=t.visitList;break;case S.LargeList:i=t.visitLargeList;break;case S.Struct:i=t.visitStruct;break;case S.Union:i=t.visitUnion;break;case S.DenseUnion:i=t.visitDenseUnion||t.visitUnion;break;case S.SparseUnion:i=t.visitSparseUnion||t.visitUnion;break;case S.Dictionary:i=t.visitDictionary;break;case S.Interval:i=t.visitInterval;break;case S.IntervalDayTime:i=t.visitIntervalDayTime||t.visitInterval;break;case S.IntervalYearMonth:i=t.visitIntervalYearMonth||t.visitInterval;break;case S.IntervalMonthDayNano:i=t.visitIntervalMonthDayNano||t.visitInterval;break;case S.Duration:i=t.visitDuration;break;case S.DurationSecond:i=t.visitDurationSecond||t.visitDuration;break;case S.DurationMillisecond:i=t.visitDurationMillisecond||t.visitDuration;break;case S.DurationMicrosecond:i=t.visitDurationMicrosecond||t.visitDuration;break;case S.DurationNanosecond:i=t.visitDurationNanosecond||t.visitDuration;break;case S.FixedSizeList:i=t.visitFixedSizeList;break;case S.Map:i=t.visitMap;break}if(typeof i=="function")return i;if(!n)return()=>null;throw new Error(`Unrecognized type '${S[e]}'`)}function Lh(t){switch(t.typeId){case S.Null:return S.Null;case S.Int:{const{bitWidth:e,isSigned:n}=t;switch(e){case 8:return n?S.Int8:S.Uint8;case 16:return n?S.Int16:S.Uint16;case 32:return n?S.Int32:S.Uint32;case 64:return n?S.Int64:S.Uint64}return S.Int}case S.Float:switch(t.precision){case ht.HALF:return S.Float16;case ht.SINGLE:return S.Float32;case ht.DOUBLE:return S.Float64}return S.Float;case S.Binary:return S.Binary;case S.LargeBinary:return S.LargeBinary;case S.BinaryView:return S.BinaryView;case S.Utf8:return S.Utf8;case S.LargeUtf8:return S.LargeUtf8;case S.Utf8View:return S.Utf8View;case S.Bool:return S.Bool;case S.Decimal:return S.Decimal;case S.Time:switch(t.unit){case fe.SECOND:return S.TimeSecond;case fe.MILLISECOND:return S.TimeMillisecond;case fe.MICROSECOND:return S.TimeMicrosecond;case fe.NANOSECOND:return S.TimeNanosecond}return S.Time;case S.Timestamp:switch(t.unit){case fe.SECOND:return S.TimestampSecond;case fe.MILLISECOND:return S.TimestampMillisecond;case fe.MICROSECOND:return S.TimestampMicrosecond;case fe.NANOSECOND:return S.TimestampNanosecond}return S.Timestamp;case S.Date:switch(t.unit){case Pn.DAY:return S.DateDay;case Pn.MILLISECOND:return S.DateMillisecond}return S.Date;case S.Interval:switch(t.unit){case Ot.DAY_TIME:return S.IntervalDayTime;case Ot.YEAR_MONTH:return S.IntervalYearMonth;case Ot.MONTH_DAY_NANO:return S.IntervalMonthDayNano}return S.Interval;case S.Duration:switch(t.unit){case fe.SECOND:return S.DurationSecond;case fe.MILLISECOND:return S.DurationMillisecond;case fe.MICROSECOND:return S.DurationMicrosecond;case fe.NANOSECOND:return S.DurationNanosecond}return S.Duration;case S.Map:return S.Map;case S.List:return S.List;case S.LargeList:return S.LargeList;case S.Struct:return S.Struct;case S.Union:switch(t.mode){case on.Dense:return S.DenseUnion;case on.Sparse:return S.SparseUnion}return S.Union;case S.FixedSizeBinary:return S.FixedSizeBinary;case S.FixedSizeList:return S.FixedSizeList;case S.Dictionary:return S.Dictionary}throw new Error(`Unrecognized type '${S[t.typeId]}'`)}de.prototype.visitInt8=null;de.prototype.visitInt16=null;de.prototype.visitInt32=null;de.prototype.visitInt64=null;de.prototype.visitUint8=null;de.prototype.visitUint16=null;de.prototype.visitUint32=null;de.prototype.visitUint64=null;de.prototype.visitFloat16=null;de.prototype.visitFloat32=null;de.prototype.visitFloat64=null;de.prototype.visitDateDay=null;de.prototype.visitDateMillisecond=null;de.prototype.visitTimestampSecond=null;de.prototype.visitTimestampMillisecond=null;de.prototype.visitTimestampMicrosecond=null;de.prototype.visitTimestampNanosecond=null;de.prototype.visitTimeSecond=null;de.prototype.visitTimeMillisecond=null;de.prototype.visitTimeMicrosecond=null;de.prototype.visitTimeNanosecond=null;de.prototype.visitDenseUnion=null;de.prototype.visitSparseUnion=null;de.prototype.visitIntervalDayTime=null;de.prototype.visitIntervalYearMonth=null;de.prototype.visitIntervalMonthDayNano=null;de.prototype.visitDuration=null;de.prototype.visitDurationSecond=null;de.prototype.visitDurationMillisecond=null;de.prototype.visitDurationMicrosecond=null;de.prototype.visitDurationNanosecond=null;const Km=new Float64Array(1),ii=new Uint32Array(Km.buffer);function qm(t){const e=(t&31744)>>10,n=(t&1023)/1024,i=Math.pow(-1,(t&32768)>>15);switch(e){case 31:return i*(n?Number.NaN:1/0);case 0:return i*(n?6103515625e-14*n:0)}return i*Math.pow(2,e-15)*(1+n)}function Xm(t){if(t!==t)return 32256;Km[0]=t;const e=(ii[1]&2147483648)>>16&65535;let n=ii[1]&2146435072,i=0;return n>=1089470464?ii[0]>0?n=31744:(n=(n&2080374784)>>16,i=(ii[1]&1048575)>>10):n<=1056964608?(i=1048576+(ii[1]&1048575),i=1048576+(i<<(n>>20)-998)>>21,n=0):(n=n-1056964608>>10,i=(ii[1]&1048575)+512>>10),e|n|i&65535}class ee extends de{}function ie(t){return(e,n,i)=>{if(e.setValid(n,i!=null))return t(e,n,i)}}const uA=(t,e,n)=>{t[e]=Math.floor(n/864e5)},Ym=(t,e,n,i)=>{if(n+1<e.length){const r=nt(e[n]),s=nt(e[n+1]);t.set(i.subarray(0,s-r),r)}},fA=({offset:t,values:e},n,i)=>{const r=t+n;i?e[r>>3]|=1<<r%8:e[r>>3]&=~(1<<r%8)},gn=({values:t},e,n)=>{t[e]=n},El=({values:t},e,n)=>{t[e]=n},Zm=({values:t},e,n)=>{t[e]=Xm(n)},hA=(t,e,n)=>{switch(t.type.precision){case ht.HALF:return Zm(t,e,n);case ht.SINGLE:case ht.DOUBLE:return El(t,e,n)}},Ll=({values:t},e,n)=>{uA(t,e,n.valueOf())},Rl=({values:t},e,n)=>{t[e]=BigInt(n)},Jm=({stride:t,values:e},n,i)=>{e.set(i.subarray(0,t),t*n)},Qm=({values:t,valueOffsets:e},n,i)=>Ym(t,e,n,i),dA=t=>{let e=t.variadicBuffers;return(!Array.isArray(e)||Object.isFrozen(e))&&(e=Array.from(e),t.variadicBuffers=e),e},eg=(t,e,n)=>{var i,r,s,o;const a=t.values;if(!a)throw new Error("BinaryView data is missing view buffer");const c=xe.ELEMENT_WIDTH,l=e*c,u=l+c;if(l<0||u>a.length)throw new RangeError(`BinaryView index ${e} out of bounds`);a.fill(0,l,u);const f=new DataView(a.buffer,a.byteOffset+l,c),h=n.length;if(f.setInt32(xe.LENGTH_OFFSET,h,!0),h<=xe.INLINE_CAPACITY){a.set(n,l+xe.INLINE_OFFSET);return}const d=((i=n[0])!==null&&i!==void 0?i:0)|((r=n[1])!==null&&r!==void 0?r:0)<<8|((s=n[2])!==null&&s!==void 0?s:0)<<16|((o=n[3])!==null&&o!==void 0?o:0)<<24;f.setUint32(xe.INLINE_OFFSET,d>>>0,!0);const p=dA(t),m=n.slice(),g=p.push(m)-1;f.setInt32(xe.BUFFER_INDEX_OFFSET,g,!0),f.setInt32(xe.BUFFER_OFFSET_OFFSET,0,!0)},pA=(t,e,n)=>{const i=n instanceof Uint8Array?n:new Uint8Array(n);eg(t,e,i)},tg=({values:t,valueOffsets:e},n,i)=>Ym(t,e,n,Oi(i)),mA=(t,e,n)=>{const i=Oi(n);eg(t,e,i)},ng=(t,e,n)=>{t.type.unit===Pn.DAY?Ll(t,e,n):Rl(t,e,n)},Pl=({values:t},e,n)=>{t[e]=BigInt(n/1e3)},Nl=({values:t},e,n)=>{t[e]=BigInt(n)},Bl=({values:t},e,n)=>{t[e]=BigInt(n*1e3)},Ol=({values:t},e,n)=>{t[e]=BigInt(n*1e6)},ig=(t,e,n)=>{switch(t.type.unit){case fe.SECOND:return Pl(t,e,n);case fe.MILLISECOND:return Nl(t,e,n);case fe.MICROSECOND:return Bl(t,e,n);case fe.NANOSECOND:return Ol(t,e,n)}},Fl=({values:t},e,n)=>{t[e]=n},Dl=({values:t},e,n)=>{t[e]=n},Ul=({values:t},e,n)=>{t[e]=n},Vl=({values:t},e,n)=>{t[e]=n},rg=(t,e,n)=>{switch(t.type.unit){case fe.SECOND:return Fl(t,e,n);case fe.MILLISECOND:return Dl(t,e,n);case fe.MICROSECOND:return Ul(t,e,n);case fe.NANOSECOND:return Vl(t,e,n)}},sg=({values:t,stride:e},n,i)=>{t.set(i.subarray(0,e),e*n)},og=(t,e,n)=>{const i=t.children[0],r=t.valueOffsets,s=Dt.getVisitFn(i),o=nt(r[e]),a=nt(r[e+1]);if(Array.isArray(n))for(let c=-1,l=o;l<a;)s(i,l++,n[++c]);else for(let c=-1,l=o;l<a;)s(i,l++,n.get(++c))},gA=(t,e,n)=>{const i=t.children[0],{valueOffsets:r}=t,s=Dt.getVisitFn(i);let{[e]:o,[e+1]:a}=r;const c=n instanceof Map?n.entries():Object.entries(n);for(const l of c)if(s(i,o,l),++o>=a)break},yA=(t,e)=>(n,i,r,s)=>i&&n(i,t,e[s]),bA=(t,e)=>(n,i,r,s)=>i&&n(i,t,e.get(s)),vA=(t,e)=>(n,i,r,s)=>i&&n(i,t,e.get(r.name)),_A=(t,e)=>(n,i,r,s)=>i&&n(i,t,e[r.name]),xA=(t,e,n)=>{const i=t.type.children.map(s=>Dt.getVisitFn(s.type)),r=n instanceof Map?vA(e,n):n instanceof ce?bA(e,n):Array.isArray(n)?yA(e,n):_A(e,n);t.type.children.forEach((s,o)=>r(i[o],t.children[o],s,o))},SA=(t,e,n)=>{t.type.mode===on.Dense?ag(t,e,n):cg(t,e,n)},ag=(t,e,n)=>{const i=t.type.typeIdToChildIndex[t.typeIds[e]],r=t.children[i];Dt.visit(r,t.valueOffsets[e],n)},cg=(t,e,n)=>{const i=t.type.typeIdToChildIndex[t.typeIds[e]],r=t.children[i];Dt.visit(r,e,n)},wA=(t,e,n)=>{var i;(i=t.dictionary)===null||i===void 0||i.set(t.values[e],n)},lg=(t,e,n)=>{switch(t.type.unit){case Ot.YEAR_MONTH:return $l(t,e,n);case Ot.DAY_TIME:return kl(t,e,n);case Ot.MONTH_DAY_NANO:return Gl(t,e,n)}},kl=({values:t},e,n)=>{t.set(n.subarray(0,2),2*e)},$l=({values:t},e,n)=>{t[e]=n[0]*12+n[1]%12},Gl=({values:t,stride:e},n,i)=>{t.set(i.subarray(0,e),e*n)},zl=({values:t},e,n)=>{t[e]=n},Hl=({values:t},e,n)=>{t[e]=n},jl=({values:t},e,n)=>{t[e]=n},Wl=({values:t},e,n)=>{t[e]=n},ug=(t,e,n)=>{switch(t.type.unit){case fe.SECOND:return zl(t,e,n);case fe.MILLISECOND:return Hl(t,e,n);case fe.MICROSECOND:return jl(t,e,n);case fe.NANOSECOND:return Wl(t,e,n)}},MA=(t,e,n)=>{const{stride:i}=t,r=t.children[0],s=Dt.getVisitFn(r);if(Array.isArray(n))for(let o=-1,a=e*i;++o<i;)s(r,a+o,n[o]);else for(let o=-1,a=e*i;++o<i;)s(r,a+o,n.get(o))};ee.prototype.visitBool=ie(fA);ee.prototype.visitInt=ie(gn);ee.prototype.visitInt8=ie(gn);ee.prototype.visitInt16=ie(gn);ee.prototype.visitInt32=ie(gn);ee.prototype.visitInt64=ie(gn);ee.prototype.visitUint8=ie(gn);ee.prototype.visitUint16=ie(gn);ee.prototype.visitUint32=ie(gn);ee.prototype.visitUint64=ie(gn);ee.prototype.visitFloat=ie(hA);ee.prototype.visitFloat16=ie(Zm);ee.prototype.visitFloat32=ie(El);ee.prototype.visitFloat64=ie(El);ee.prototype.visitUtf8=ie(tg);ee.prototype.visitLargeUtf8=ie(tg);ee.prototype.visitUtf8View=ie(mA);ee.prototype.visitBinary=ie(Qm);ee.prototype.visitLargeBinary=ie(Qm);ee.prototype.visitBinaryView=ie(pA);ee.prototype.visitFixedSizeBinary=ie(Jm);ee.prototype.visitDate=ie(ng);ee.prototype.visitDateDay=ie(Ll);ee.prototype.visitDateMillisecond=ie(Rl);ee.prototype.visitTimestamp=ie(ig);ee.prototype.visitTimestampSecond=ie(Pl);ee.prototype.visitTimestampMillisecond=ie(Nl);ee.prototype.visitTimestampMicrosecond=ie(Bl);ee.prototype.visitTimestampNanosecond=ie(Ol);ee.prototype.visitTime=ie(rg);ee.prototype.visitTimeSecond=ie(Fl);ee.prototype.visitTimeMillisecond=ie(Dl);ee.prototype.visitTimeMicrosecond=ie(Ul);ee.prototype.visitTimeNanosecond=ie(Vl);ee.prototype.visitDecimal=ie(sg);ee.prototype.visitList=ie(og);ee.prototype.visitLargeList=ie(og);ee.prototype.visitStruct=ie(xA);ee.prototype.visitUnion=ie(SA);ee.prototype.visitDenseUnion=ie(ag);ee.prototype.visitSparseUnion=ie(cg);ee.prototype.visitDictionary=ie(wA);ee.prototype.visitInterval=ie(lg);ee.prototype.visitIntervalDayTime=ie(kl);ee.prototype.visitIntervalYearMonth=ie($l);ee.prototype.visitIntervalMonthDayNano=ie(Gl);ee.prototype.visitDuration=ie(ug);ee.prototype.visitDurationSecond=ie(zl);ee.prototype.visitDurationMillisecond=ie(Hl);ee.prototype.visitDurationMicrosecond=ie(jl);ee.prototype.visitDurationNanosecond=ie(Wl);ee.prototype.visitFixedSizeList=ie(MA);ee.prototype.visitMap=ie(gA);const Dt=new ee,$t=Symbol.for("parent"),vi=Symbol.for("rowIndex");class Kl{constructor(e,n){return this[$t]=e,this[vi]=n,new Proxy(this,CA)}toArray(){return Object.values(this.toJSON())}toJSON(){const e=this[vi],n=this[$t],i=n.type.children,r={};for(let s=-1,o=i.length;++s<o;)r[i[s].name]=wt.visit(n.children[s],e);return r}toString(){return`{${[...this].map(([e,n])=>`${qn(e)}: ${qn(n)}`).join(", ")}}`}[Symbol.for("nodejs.util.inspect.custom")](){return this.toString()}[Symbol.iterator](){return new TA(this[$t],this[vi])}}class TA{constructor(e,n){this.childIndex=0,this.children=e.children,this.rowIndex=n,this.childFields=e.type.children,this.numChildren=this.childFields.length}[Symbol.iterator](){return this}next(){const e=this.childIndex;return e<this.numChildren?(this.childIndex=e+1,{done:!1,value:[this.childFields[e].name,wt.visit(this.children[e],this.rowIndex)]}):{done:!0,value:null}}}Object.defineProperties(Kl.prototype,{[Symbol.toStringTag]:{enumerable:!1,configurable:!1,value:"Row"},[$t]:{writable:!0,enumerable:!1,configurable:!1,value:null},[vi]:{writable:!0,enumerable:!1,configurable:!1,value:-1}});class AA{isExtensible(){return!1}deleteProperty(){return!1}preventExtensions(){return!0}ownKeys(e){return e[$t].type.children.map(n=>n.name)}has(e,n){return e[$t].type.children.some(i=>i.name===n)}getOwnPropertyDescriptor(e,n){if(e[$t].type.children.some(i=>i.name===n))return{writable:!0,enumerable:!0,configurable:!0}}get(e,n){if(Reflect.has(e,n))return e[n];const i=e[$t].type.children.findIndex(r=>r.name===n);if(i!==-1){const r=wt.visit(e[$t].children[i],e[vi]);return Reflect.set(e,n,r),r}}set(e,n,i){const r=e[$t].type.children.findIndex(s=>s.name===n);return r!==-1?(Dt.visit(e[$t].children[r],e[vi],i),Reflect.set(e,n,i)):Reflect.has(e,n)||typeof n=="symbol"?Reflect.set(e,n,i):!1}}const CA=new AA;class K extends de{}function te(t){return(e,n)=>e.getValid(n)?t(e,n):null}const IA=(t,e)=>864e5*t[e],ri=16,EA=12,LA=(t,e)=>null,fg=(t,e,n)=>{if(n+1>=e.length)return null;const i=nt(e[n]),r=nt(e[n+1]);return t.subarray(i,r)},RA=({offset:t,values:e},n)=>{const i=t+n;return(e[i>>3]&1<<i%8)!==0},hg=({values:t},e)=>IA(t,e),dg=({values:t},e)=>nt(t[e]),Bn=({stride:t,values:e},n)=>e[t*n],PA=({stride:t,values:e},n)=>qm(e[t*n]),pg=({values:t},e)=>t[e],NA=({stride:t,values:e},n)=>e.subarray(t*n,t*(n+1)),mg=({values:t,valueOffsets:e},n)=>fg(t,e,n),gg=(t,e)=>{var n;const i=t.values;if(!i)throw new Error("BinaryView data is missing view buffer");const r=e*ri,s=r+ri;if(r<0||s>i.length)throw new Error(`BinaryView data buffer is too short: expected ${ri} bytes, got ${Math.max(0,i.length-r)}`);const o=i.subarray(r,s);if(o.length<ri)throw new Error(`BinaryView data buffer is too short: expected ${ri} bytes, got ${o.length}`);const a=new DataView(i.buffer,o.byteOffset,ri),c=a.getInt32(0,!0);if(c<=0)return new Uint8Array(0);if(c<=EA)return o.subarray(4,4+c);const l=a.getInt32(8,!0),u=a.getInt32(12,!0),f=(n=t.variadicBuffers)===null||n===void 0?void 0:n[l];if(!f)throw new Error(`BinaryView variadic buffer ${l} is missing`);return f.subarray(u,u+c)},BA=(t,e)=>gg(t,e),yg=({values:t,valueOffsets:e},n)=>{const i=fg(t,e,n);return i!==null?um(i):null},OA=(t,e)=>{const n=gg(t,e);return um(n)},FA=({values:t},e)=>t[e],DA=({type:t,values:e},n)=>t.precision!==ht.HALF?e[n]:qm(e[n]),UA=(t,e)=>t.type.unit===Pn.DAY?hg(t,e):dg(t,e),bg=({values:t},e)=>1e3*nt(t[e]),vg=({values:t},e)=>nt(t[e]),_g=({values:t},e)=>hm(t[e],BigInt(1e3)),xg=({values:t},e)=>hm(t[e],BigInt(1e6)),VA=(t,e)=>{switch(t.type.unit){case fe.SECOND:return bg(t,e);case fe.MILLISECOND:return vg(t,e);case fe.MICROSECOND:return _g(t,e);case fe.NANOSECOND:return xg(t,e)}},Sg=({values:t},e)=>t[e],wg=({values:t},e)=>t[e],Mg=({values:t},e)=>t[e],Tg=({values:t},e)=>t[e],kA=(t,e)=>{switch(t.type.unit){case fe.SECOND:return Sg(t,e);case fe.MILLISECOND:return wg(t,e);case fe.MICROSECOND:return Mg(t,e);case fe.NANOSECOND:return Tg(t,e)}},$A=({values:t,stride:e},n)=>Al.decimal(t.subarray(e*n,e*(n+1))),Ag=(t,e)=>{const{valueOffsets:n,stride:i,children:r}=t,s=nt(n[e*i]),o=nt(n[e*i+1]),c=r[0].slice(s,o-s);return new ce([c])},GA=(t,e)=>{const{valueOffsets:n,children:i}=t,{[e]:r,[e+1]:s}=n,o=i[0];return new wo(o.slice(r,s-r))},zA=(t,e)=>new Kl(t,e),HA=(t,e)=>t.type.mode===on.Dense?Cg(t,e):Ig(t,e),Cg=(t,e)=>{const n=t.type.typeIdToChildIndex[t.typeIds[e]],i=t.children[n];return wt.visit(i,t.valueOffsets[e])},Ig=(t,e)=>{const n=t.type.typeIdToChildIndex[t.typeIds[e]],i=t.children[n];return wt.visit(i,e)},jA=(t,e)=>{var n;return(n=t.dictionary)===null||n===void 0?void 0:n.get(t.values[e])},WA=(t,e)=>t.type.unit===Ot.MONTH_DAY_NANO?Rg(t,e):t.type.unit===Ot.DAY_TIME?Eg(t,e):Lg(t,e),Eg=({values:t},e)=>t.subarray(2*e,2*(e+1)),Lg=({values:t},e)=>{const n=t[e],i=new Int32Array(2);return i[0]=Math.trunc(n/12),i[1]=Math.trunc(n%12),i},Rg=({values:t},e)=>t.subarray(4*e,4*(e+1)),Pg=({values:t},e)=>t[e],Ng=({values:t},e)=>t[e],Bg=({values:t},e)=>t[e],Og=({values:t},e)=>t[e],KA=(t,e)=>{switch(t.type.unit){case fe.SECOND:return Pg(t,e);case fe.MILLISECOND:return Ng(t,e);case fe.MICROSECOND:return Bg(t,e);case fe.NANOSECOND:return Og(t,e)}},qA=(t,e)=>{const{stride:n,children:i}=t,s=i[0].slice(e*n,n);return new ce([s])};K.prototype.visitNull=te(LA);K.prototype.visitBool=te(RA);K.prototype.visitInt=te(FA);K.prototype.visitInt8=te(Bn);K.prototype.visitInt16=te(Bn);K.prototype.visitInt32=te(Bn);K.prototype.visitInt64=te(pg);K.prototype.visitUint8=te(Bn);K.prototype.visitUint16=te(Bn);K.prototype.visitUint32=te(Bn);K.prototype.visitUint64=te(pg);K.prototype.visitFloat=te(DA);K.prototype.visitFloat16=te(PA);K.prototype.visitFloat32=te(Bn);K.prototype.visitFloat64=te(Bn);K.prototype.visitUtf8=te(yg);K.prototype.visitLargeUtf8=te(yg);K.prototype.visitUtf8View=te(OA);K.prototype.visitBinary=te(mg);K.prototype.visitLargeBinary=te(mg);K.prototype.visitBinaryView=te(BA);K.prototype.visitFixedSizeBinary=te(NA);K.prototype.visitDate=te(UA);K.prototype.visitDateDay=te(hg);K.prototype.visitDateMillisecond=te(dg);K.prototype.visitTimestamp=te(VA);K.prototype.visitTimestampSecond=te(bg);K.prototype.visitTimestampMillisecond=te(vg);K.prototype.visitTimestampMicrosecond=te(_g);K.prototype.visitTimestampNanosecond=te(xg);K.prototype.visitTime=te(kA);K.prototype.visitTimeSecond=te(Sg);K.prototype.visitTimeMillisecond=te(wg);K.prototype.visitTimeMicrosecond=te(Mg);K.prototype.visitTimeNanosecond=te(Tg);K.prototype.visitDecimal=te($A);K.prototype.visitList=te(Ag);K.prototype.visitLargeList=te(Ag);K.prototype.visitStruct=te(zA);K.prototype.visitUnion=te(HA);K.prototype.visitDenseUnion=te(Cg);K.prototype.visitSparseUnion=te(Ig);K.prototype.visitDictionary=te(jA);K.prototype.visitInterval=te(WA);K.prototype.visitIntervalDayTime=te(Eg);K.prototype.visitIntervalYearMonth=te(Lg);K.prototype.visitIntervalMonthDayNano=te(Rg);K.prototype.visitDuration=te(KA);K.prototype.visitDurationSecond=te(Pg);K.prototype.visitDurationMillisecond=te(Ng);K.prototype.visitDurationMicrosecond=te(Bg);K.prototype.visitDurationNanosecond=te(Og);K.prototype.visitFixedSizeList=te(qA);K.prototype.visitMap=te(GA);const wt=new K,Gn=Symbol.for("keys"),_i=Symbol.for("vals"),li=Symbol.for("kKeysAsStrings"),Sc=Symbol.for("_kKeysAsStrings");class wo{constructor(e){return this[Gn]=new ce([e.children[0]]).memoize(),this[_i]=e.children[1],new Proxy(this,new YA)}get[li](){return this[Sc]||(this[Sc]=Array.from(this[Gn].toArray(),String))}[Symbol.iterator](){return new XA(this[Gn],this[_i])}get size(){return this[Gn].length}toArray(){return Object.values(this.toJSON())}toJSON(){const e=this[Gn],n=this[_i],i={};for(let r=-1,s=e.length;++r<s;)i[e.get(r)]=wt.visit(n,r);return i}toString(){return`{${[...this].map(([e,n])=>`${qn(e)}: ${qn(n)}`).join(", ")}}`}[Symbol.for("nodejs.util.inspect.custom")](){return this.toString()}}class XA{constructor(e,n){this.keys=e,this.vals=n,this.keyIndex=0,this.numKeys=e.length}[Symbol.iterator](){return this}next(){const e=this.keyIndex;return e===this.numKeys?{done:!0,value:null}:(this.keyIndex++,{done:!1,value:[this.keys.get(e),wt.visit(this.vals,e)]})}}class YA{isExtensible(){return!1}deleteProperty(){return!1}preventExtensions(){return!0}ownKeys(e){return e[li]}has(e,n){return e[li].includes(n)}getOwnPropertyDescriptor(e,n){if(e[li].indexOf(n)!==-1)return{writable:!0,enumerable:!0,configurable:!0}}get(e,n){if(Reflect.has(e,n))return e[n];const i=e[li].indexOf(n);if(i!==-1){const r=wt.visit(Reflect.get(e,_i),i);return Reflect.set(e,n,r),r}}set(e,n,i){const r=e[li].indexOf(n);return r!==-1?(Dt.visit(Reflect.get(e,_i),r,i),Reflect.set(e,n,i)):Reflect.has(e,n)?Reflect.set(e,n,i):!1}}Object.defineProperties(wo.prototype,{[Symbol.toStringTag]:{enumerable:!1,configurable:!1,value:"Row"},[Gn]:{writable:!0,enumerable:!1,configurable:!1,value:null},[_i]:{writable:!0,enumerable:!1,configurable:!1,value:null},[Sc]:{writable:!0,enumerable:!1,configurable:!1,value:null}});let Rh;function Fg(t,e,n,i){const{length:r=0}=t;let s=typeof e!="number"?0:e,o=typeof n!="number"?r:n;return s<0&&(s=(s%r+r)%r),o<0&&(o=(o%r+r)%r),o<s&&(Rh=s,s=o,o=Rh),o>r&&(o=r),i?i(t,s,o):[s,o]}const ql=(t,e)=>t<0?e+t:t,Ph=t=>t!==t;function Fi(t){if(typeof t!=="object"||t===null)return Ph(t)?Ph:n=>n===t;if(t instanceof Date){const n=t.valueOf();return i=>i instanceof Date?i.valueOf()===n:!1}return ArrayBuffer.isView(t)?n=>n?tA(t,n):!1:t instanceof Map?JA(t):Array.isArray(t)?ZA(t):t instanceof ce?QA(t):eC(t,!0)}function ZA(t){const e=[];for(let n=-1,i=t.length;++n<i;)e[n]=Fi(t[n]);return Mo(e)}function JA(t){let e=-1;const n=[];for(const i of t.values())n[++e]=Fi(i);return Mo(n)}function QA(t){const e=[];for(let n=-1,i=t.length;++n<i;)e[n]=Fi(t.get(n));return Mo(e)}function eC(t,e=!1){const n=Object.keys(t);if(!e&&n.length===0)return()=>!1;const i=[];for(let r=-1,s=n.length;++r<s;)i[r]=Fi(t[n[r]]);return Mo(i,n)}function Mo(t,e){return n=>{if(!n||typeof n!="object")return!1;switch(n.constructor){case Array:return tC(t,n);case Map:return Nh(t,n,n.keys());case wo:case Kl:case Object:case void 0:return Nh(t,n,e||Object.keys(n))}return n instanceof ce?nC(t,n):!1}}function tC(t,e){const n=t.length;if(e.length!==n)return!1;for(let i=-1;++i<n;)if(!t[i](e[i]))return!1;return!0}function nC(t,e){const n=t.length;if(e.length!==n)return!1;for(let i=-1;++i<n;)if(!t[i](e.get(i)))return!1;return!0}function Nh(t,e,n){const i=n[Symbol.iterator](),r=e instanceof Map?e.keys():Object.keys(e)[Symbol.iterator](),s=e instanceof Map?e.values():Object.values(e)[Symbol.iterator]();let o=0;const a=t.length;let c=s.next(),l=i.next(),u=r.next();for(;o<a&&!l.done&&!u.done&&!c.done&&!(l.value!==u.value||!t[o](c.value));++o,l=i.next(),u=r.next(),c=s.next());return o===a&&l.done&&u.done&&c.done?!0:(i.return&&i.return(),r.return&&r.return(),s.return&&s.return(),!1)}function Dg(t,e,n,i){return(n&1<<i)!==0}function iC(t,e,n,i){return(n&1<<i)>>i}function Bh(t,e,n){const i=n.byteLength+7&-8;if(t>0||n.byteLength<i){const r=new Uint8Array(i);return r.set(t%8===0?n.subarray(t>>3):rC(new Xl(n,t,e,null,Dg)).subarray(0,i)),r}return n}function rC(t){const e=[];let n=0,i=0,r=0;for(const o of t)o&&(r|=1<<i),++i===8&&(e[n++]=r,r=i=0);(n===0||i>0)&&(e[n++]=r);const s=new Uint8Array(e.length+7&-8);return s.set(e),s}class Xl{constructor(e,n,i,r,s){this.bytes=e,this.length=i,this.context=r,this.get=s,this.bit=n%8,this.byteIndex=n>>3,this.byte=e[this.byteIndex++],this.index=0}next(){return this.index<this.length?(this.bit===8&&(this.bit=0,this.byte=this.bytes[this.byteIndex++]),{value:this.get(this.context,this.index++,this.byte,this.bit++)}):{done:!0,value:null}}[Symbol.iterator](){return this}}function wc(t,e,n){if(n-e<=0)return 0;if(n-e<8){let s=0;for(const o of new Xl(t,e,n-e,t,iC))s+=o;return s}const i=n>>3<<3,r=e+(e%8===0?0:8-e%8);return wc(t,e,r)+wc(t,i,n)+sC(t,r>>3,i-r>>3)}function sC(t,e,n){let i=0,r=Math.trunc(e);const s=new DataView(t.buffer,t.byteOffset,t.byteLength),o=n===void 0?t.byteLength:r+n;for(;o-r>=4;)i+=ga(s.getUint32(r)),r+=4;for(;o-r>=2;)i+=ga(s.getUint16(r)),r+=2;for(;o-r>=1;)i+=ga(s.getUint8(r)),r+=1;return i}function ga(t){let e=Math.trunc(t);return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}const oC=-1,Ug=Symbol.for("apache-arrow/Data");class he{static isData(e){return e?.[Ug]===!0}get typeId(){return this.type.typeId}get ArrayType(){return this.type.ArrayType}get buffers(){return[this.valueOffsets,this.values,this.nullBitmap,this.typeIds]}get nullable(){if(this._nullCount!==0){const{type:e}=this;return re.isSparseUnion(e)?this.children.some(n=>n.nullable):re.isDenseUnion(e)?this.children.some(n=>n.nullable):this.nullBitmap&&this.nullBitmap.byteLength>0}return!0}get byteLength(){let e=0;const{valueOffsets:n,values:i,nullBitmap:r,typeIds:s}=this;return n&&(e+=n.byteLength),i&&(e+=i.byteLength),r&&(e+=r.byteLength),s&&(e+=s.byteLength),e+=this.variadicBuffers.reduce((o,a)=>{var c;return o+((c=a?.byteLength)!==null&&c!==void 0?c:0)},0),this.children.reduce((o,a)=>o+a.byteLength,e)}get nullCount(){if(re.isUnion(this.type))return this.children.reduce((i,r)=>i+r.nullCount,0);let e=this._nullCount,n;return e<=oC&&(n=this.nullBitmap)&&(this._nullCount=e=n.length===0?0:this.length-wc(n,this.offset,this.offset+this.length)),e}constructor(e,n,i,r,s,o=[],a,c=[]){var l;this.type=e,this.children=o,this.dictionary=a,this.offset=Math.floor(Math.max(n||0,0)),this.length=Math.floor(Math.max(i||0,0)),this._nullCount=Math.floor(Math.max(r||0,-1));let u;s instanceof he?(this.stride=s.stride,this.values=s.values,this.typeIds=s.typeIds,this.nullBitmap=s.nullBitmap,this.valueOffsets=s.valueOffsets,this.variadicBuffers=s.variadicBuffers):(this.stride=Zt(e),s&&((u=s[0])&&(this.valueOffsets=u),(u=s[1])&&(this.values=u),(u=s[2])&&(this.nullBitmap=u),(u=s[3])&&(this.typeIds=u)),this.variadicBuffers=c),(l=this.variadicBuffers)!==null&&l!==void 0||(this.variadicBuffers=[])}getValid(e){const{type:n}=this;if(re.isUnion(n)){const i=n,r=this.typeIds[e],s=i.typeIdToChildIndex[r],o=this.children[s],a=this.valueOffsets,c=i.mode===on.Dense&&a?Number(a[e]):e;return o.getValid(c)}if(this.nullable&&this.nullCount>0){const i=this.offset+e;return(this.nullBitmap[i>>3]&1<<i%8)!==0}return!0}setValid(e,n){let i;const{type:r}=this;if(re.isUnion(r)){const s=r,o=this.typeIds[e],a=s.typeIdToChildIndex[o],c=this.children[a],l=this.valueOffsets,u=s.mode===on.Dense&&l?Number(l[e]):e;i=c.getValid(u),c.setValid(u,n)}else{let{nullBitmap:s}=this;const{offset:o,length:a}=this,c=o+e,l=1<<c%8,u=c>>3;(!s||s.byteLength<=u)&&(s=new Uint8Array((o+a+63&-64)>>3).fill(255),this.nullCount>0?(s.set(Bh(o,a,this.nullBitmap),0),Object.assign(this,{nullBitmap:s})):Object.assign(this,{nullBitmap:s,_nullCount:0}));const f=s[u];i=(f&l)!==0,s[u]=n?f|l:f&~l}return i!==!!n&&(this._nullCount=this.nullCount+(n?-1:1)),n}clone(e=this.type,n=this.offset,i=this.length,r=this._nullCount,s=this,o=this.children,a=this.variadicBuffers){return new he(e,n,i,r,s,o,this.dictionary,a)}slice(e,n){const{stride:i,typeId:r,children:s}=this,o=+(this._nullCount===0)-1,a=r===16?i:1,c=this._sliceBuffers(e,n,i,r);return this.clone(this.type,this.offset+e,n,o,c,s.length===0||this.valueOffsets?s:this._sliceChildren(s,a*e,a*n),this.variadicBuffers)}_changeLengthAndBackfillNullBitmap(e){if(this.typeId===S.Null)return this.clone(this.type,0,e,0,this.buffers,this.children,this.variadicBuffers);const{length:n,nullCount:i}=this,r=new Uint8Array((e+63&-64)>>3).fill(255,0,n>>3);r[n>>3]=(1<<n-(n&-8))-1,i>0&&r.set(Bh(this.offset,n,this.nullBitmap),0);const s=this.buffers;return s[Vt.VALIDITY]=r,this.clone(this.type,0,e,i+(e-n),s,this.children,this.variadicBuffers)}_sliceBuffers(e,n,i,r){let s;const{buffers:o}=this;if((s=o[Vt.TYPE])&&(o[Vt.TYPE]=s.subarray(e,e+n)),re.isBinaryView(this.type)||re.isUtf8View(this.type)){const a=xe.ELEMENT_WIDTH;(s=o[Vt.DATA])&&(o[Vt.DATA]=s.subarray(e*a,(e+n)*a))}else(s=o[Vt.OFFSET])&&(o[Vt.OFFSET]=s.subarray(e,e+n+1))||(s=o[Vt.DATA])&&(o[Vt.DATA]=r===6?s:s.subarray(i*e,i*(e+n)));return o}_sliceChildren(e,n,i){return e.map(r=>r.slice(n,i))}}he.prototype.children=Object.freeze([]);he.prototype[Ug]=!0;Object.defineProperty(he,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===he&&he.isData(e)}});class mr extends de{visit(e){return this.getVisitFn(e.type).call(this,e)}visitNull(e){const{["type"]:n,["offset"]:i=0,["length"]:r=0}=e;return new he(n,i,r,r)}visitBool(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.nullBitmap),s=Ke(n.ArrayType,e.data),{["length"]:o=s.length>>3,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new he(n,i,o,a,[void 0,s,r])}visitInt(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.nullBitmap),s=Ke(n.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new he(n,i,o,a,[void 0,s,r])}visitFloat(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.nullBitmap),s=Ke(n.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new he(n,i,o,a,[void 0,s,r])}visitUtf8(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.data),s=Ae(e.nullBitmap),o=er(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new he(n,i,a,c,[o,r,s])}visitUtf8View(e){var n;const{["type"]:i,["offset"]:r=0}=e,s=Ke(i.ArrayType,e.views),o=Ae(e.nullBitmap),a=(e.variadicBuffers||[]).map(u=>Ae(u)),c=(n=e.length)!==null&&n!==void 0?n:Math.trunc(s.length/Ir.ELEMENT_WIDTH),l=e.nullBitmap?-1:0;return new he(i,r,c,l,[void 0,s,o],[],void 0,a)}visitLargeUtf8(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.data),s=Ae(e.nullBitmap),o=pa(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new he(n,i,a,c,[o,r,s])}visitBinary(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.data),s=Ae(e.nullBitmap),o=er(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new he(n,i,a,c,[o,r,s])}visitBinaryView(e){var n;const{["type"]:i,["offset"]:r=0}=e,s=Ke(i.ArrayType,e.views),o=Ae(e.nullBitmap),a=(e.variadicBuffers||[]).map(u=>Ae(u)),c=(n=e.length)!==null&&n!==void 0?n:Math.trunc(s.length/xe.ELEMENT_WIDTH),l=e.nullBitmap?-1:0;return new he(i,r,c,l,[void 0,s,o],[],void 0,a)}visitLargeBinary(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.data),s=Ae(e.nullBitmap),o=pa(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new he(n,i,a,c,[o,r,s])}visitFixedSizeBinary(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.nullBitmap),s=Ke(n.ArrayType,e.data),{["length"]:o=s.length/Zt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new he(n,i,o,a,[void 0,s,r])}visitDate(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.nullBitmap),s=Ke(n.ArrayType,e.data),{["length"]:o=s.length/Zt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new he(n,i,o,a,[void 0,s,r])}visitTimestamp(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.nullBitmap),s=Ke(n.ArrayType,e.data),{["length"]:o=s.length/Zt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new he(n,i,o,a,[void 0,s,r])}visitTime(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.nullBitmap),s=Ke(n.ArrayType,e.data),{["length"]:o=s.length/Zt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new he(n,i,o,a,[void 0,s,r])}visitDecimal(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.nullBitmap),s=Ke(n.ArrayType,e.data),{["length"]:o=s.length/Zt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new he(n,i,o,a,[void 0,s,r])}visitList(e){const{["type"]:n,["offset"]:i=0,["child"]:r}=e,s=Ae(e.nullBitmap),o=er(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new he(n,i,a,c,[o,void 0,s],[r])}visitLargeList(e){const{["type"]:n,["offset"]:i=0,["child"]:r}=e,s=Ae(e.nullBitmap),o=pa(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new he(n,i,a,c,[o,void 0,s],[r])}visitStruct(e){const{["type"]:n,["offset"]:i=0,["children"]:r=[]}=e,s=Ae(e.nullBitmap),{length:o=r.reduce((c,{length:l})=>Math.max(c,l),0),nullCount:a=e.nullBitmap?-1:0}=e;return new he(n,i,o,a,[void 0,void 0,s],r)}visitUnion(e){const{["type"]:n,["offset"]:i=0,["children"]:r=[]}=e,s=Ke(n.ArrayType,e.typeIds),{["length"]:o=s.length,["nullCount"]:a=-1}=e;if(re.isSparseUnion(n))return new he(n,i,o,a,[void 0,void 0,void 0,s],r);const c=er(e.valueOffsets);return new he(n,i,o,a,[c,void 0,void 0,s],r)}visitDictionary(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.nullBitmap),s=Ke(n.indices.ArrayType,e.data),{["dictionary"]:o=new ce([new mr().visit({type:n.dictionary})])}=e,{["length"]:a=s.length,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new he(n,i,a,c,[void 0,s,r],[],o)}visitInterval(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.nullBitmap),s=Ke(n.ArrayType,e.data),{["length"]:o=s.length/Zt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new he(n,i,o,a,[void 0,s,r])}visitDuration(e){const{["type"]:n,["offset"]:i=0}=e,r=Ae(e.nullBitmap),s=Ke(n.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new he(n,i,o,a,[void 0,s,r])}visitFixedSizeList(e){const{["type"]:n,["offset"]:i=0,["child"]:r=new mr().visit({type:n.valueType})}=e,s=Ae(e.nullBitmap),{["length"]:o=r.length/Zt(n),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new he(n,i,o,a,[void 0,void 0,s],[r])}visitMap(e){const{["type"]:n,["offset"]:i=0,["child"]:r=new mr().visit({type:n.childType})}=e,s=Ae(e.nullBitmap),o=er(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new he(n,i,a,c,[o,void 0,s],[r])}}const aC=new mr;function Pe(t){return aC.visit(t)}class Oh{constructor(e=0,n){this.numChunks=e,this.getChunkIterator=n,this.chunkIndex=0,this.chunkIterator=this.getChunkIterator(0)}next(){for(;this.chunkIndex<this.numChunks;){const e=this.chunkIterator.next();if(!e.done)return e;++this.chunkIndex<this.numChunks&&(this.chunkIterator=this.getChunkIterator(this.chunkIndex))}return{done:!0,value:null}}[Symbol.iterator](){return this}}function cC(t){return t.some(e=>e.nullable)}function Vg(t){return t.reduce((e,n)=>e+n.nullCount,0)}function kg(t){return t.reduce((e,n,i)=>(e[i+1]=e[i]+n.length,e),new Uint32Array(t.length+1))}function $g(t,e,n,i){const r=[];for(let s=-1,o=t.length;++s<o;){const a=t[s],c=e[s],{length:l}=a;if(c>=i)break;if(n>=c+l)continue;if(c>=n&&c+l<=i){r.push(a);continue}const u=Math.max(0,n-c),f=Math.min(i-c,l);r.push(a.slice(u,f-u))}return r.length===0&&r.push(t[0].slice(0,0)),r}function Yl(t,e,n,i){let r=0,s=0,o=e.length-1;do{if(r>=o-1)return n<e[o]?i(t,r,n-e[r]):null;s=r+Math.trunc((o-r)*.5),n<e[s]?o=s:r=s}while(r<o)}function Zl(t,e){return t.getValid(e)}function Qs(t){function e(n,i,r){return t(n[i],r)}return function(n){const i=this.data;return Yl(i,this._offsets,n,e)}}function Gg(t){let e;function n(i,r,s){return t(i[r],s,e)}return function(i,r){const s=this.data;e=r;const o=Yl(s,this._offsets,i,n);return e=void 0,o}}function zg(t){let e;function n(i,r,s){let o=s,a=0,c=0;for(let l=r-1,u=i.length;++l<u;){const f=i[l];if(~(a=t(f,e,o)))return c+a;o=0,c+=f.length}return-1}return function(i,r){e=i;const s=this.data,o=typeof r!="number"?n(s,0,0):Yl(s,this._offsets,r,n);return e=void 0,o}}class q extends de{}function lC(t,e){return e===null&&t.length>0?0:-1}function uC(t,e){const{nullBitmap:n}=t;if(!n||t.nullCount<=0)return-1;let i=0;for(const r of new Xl(n,t.offset+(e||0),t.length,n,Dg)){if(!r)return i;++i}return-1}function se(t,e,n){if(e===void 0)return-1;if(e===null)switch(t.typeId){case S.Union:break;case S.Dictionary:break;default:return uC(t,n)}const i=wt.getVisitFn(t),r=Fi(e);for(let s=(n||0)-1,o=t.length;++s<o;)if(r(i(t,s)))return s;return-1}function Hg(t,e,n){const i=wt.getVisitFn(t),r=Fi(e);for(let s=(n||0)-1,o=t.length;++s<o;)if(r(i(t,s)))return s;return-1}q.prototype.visitNull=lC;q.prototype.visitBool=se;q.prototype.visitInt=se;q.prototype.visitInt8=se;q.prototype.visitInt16=se;q.prototype.visitInt32=se;q.prototype.visitInt64=se;q.prototype.visitUint8=se;q.prototype.visitUint16=se;q.prototype.visitUint32=se;q.prototype.visitUint64=se;q.prototype.visitFloat=se;q.prototype.visitFloat16=se;q.prototype.visitFloat32=se;q.prototype.visitFloat64=se;q.prototype.visitUtf8=se;q.prototype.visitLargeUtf8=se;q.prototype.visitUtf8View=se;q.prototype.visitBinary=se;q.prototype.visitLargeBinary=se;q.prototype.visitBinaryView=se;q.prototype.visitFixedSizeBinary=se;q.prototype.visitDate=se;q.prototype.visitDateDay=se;q.prototype.visitDateMillisecond=se;q.prototype.visitTimestamp=se;q.prototype.visitTimestampSecond=se;q.prototype.visitTimestampMillisecond=se;q.prototype.visitTimestampMicrosecond=se;q.prototype.visitTimestampNanosecond=se;q.prototype.visitTime=se;q.prototype.visitTimeSecond=se;q.prototype.visitTimeMillisecond=se;q.prototype.visitTimeMicrosecond=se;q.prototype.visitTimeNanosecond=se;q.prototype.visitDecimal=se;q.prototype.visitList=se;q.prototype.visitLargeList=se;q.prototype.visitStruct=se;q.prototype.visitUnion=se;q.prototype.visitDenseUnion=Hg;q.prototype.visitSparseUnion=Hg;q.prototype.visitDictionary=se;q.prototype.visitInterval=se;q.prototype.visitIntervalDayTime=se;q.prototype.visitIntervalYearMonth=se;q.prototype.visitIntervalMonthDayNano=se;q.prototype.visitDuration=se;q.prototype.visitDurationSecond=se;q.prototype.visitDurationMillisecond=se;q.prototype.visitDurationMicrosecond=se;q.prototype.visitDurationNanosecond=se;q.prototype.visitFixedSizeList=se;q.prototype.visitMap=se;const eo=new q;class X extends de{}function ne(t){const{type:e}=t;if(t.nullCount===0&&t.stride===1&&(re.isInt(e)&&e.bitWidth!==64||re.isTime(e)&&e.bitWidth!==64||re.isFloat(e)&&e.precision!==ht.HALF))return new Oh(t.data.length,i=>{const r=t.data[i];return r.values.subarray(0,r.length)[Symbol.iterator]()});let n=0;return new Oh(t.data.length,i=>{const s=t.data[i].length,o=t.slice(n,n+s);return n+=s,new fC(o)})}class fC{constructor(e){this.vector=e,this.index=0}next(){return this.index<this.vector.length?{value:this.vector.get(this.index++)}:{done:!0,value:null}}[Symbol.iterator](){return this}}X.prototype.visitNull=ne;X.prototype.visitBool=ne;X.prototype.visitInt=ne;X.prototype.visitInt8=ne;X.prototype.visitInt16=ne;X.prototype.visitInt32=ne;X.prototype.visitInt64=ne;X.prototype.visitUint8=ne;X.prototype.visitUint16=ne;X.prototype.visitUint32=ne;X.prototype.visitUint64=ne;X.prototype.visitFloat=ne;X.prototype.visitFloat16=ne;X.prototype.visitFloat32=ne;X.prototype.visitFloat64=ne;X.prototype.visitUtf8=ne;X.prototype.visitLargeUtf8=ne;X.prototype.visitUtf8View=ne;X.prototype.visitBinary=ne;X.prototype.visitLargeBinary=ne;X.prototype.visitBinaryView=ne;X.prototype.visitFixedSizeBinary=ne;X.prototype.visitDate=ne;X.prototype.visitDateDay=ne;X.prototype.visitDateMillisecond=ne;X.prototype.visitTimestamp=ne;X.prototype.visitTimestampSecond=ne;X.prototype.visitTimestampMillisecond=ne;X.prototype.visitTimestampMicrosecond=ne;X.prototype.visitTimestampNanosecond=ne;X.prototype.visitTime=ne;X.prototype.visitTimeSecond=ne;X.prototype.visitTimeMillisecond=ne;X.prototype.visitTimeMicrosecond=ne;X.prototype.visitTimeNanosecond=ne;X.prototype.visitDecimal=ne;X.prototype.visitList=ne;X.prototype.visitLargeList=ne;X.prototype.visitStruct=ne;X.prototype.visitUnion=ne;X.prototype.visitDenseUnion=ne;X.prototype.visitSparseUnion=ne;X.prototype.visitDictionary=ne;X.prototype.visitInterval=ne;X.prototype.visitIntervalDayTime=ne;X.prototype.visitIntervalYearMonth=ne;X.prototype.visitIntervalMonthDayNano=ne;X.prototype.visitDuration=ne;X.prototype.visitDurationSecond=ne;X.prototype.visitDurationMillisecond=ne;X.prototype.visitDurationMicrosecond=ne;X.prototype.visitDurationNanosecond=ne;X.prototype.visitFixedSizeList=ne;X.prototype.visitMap=ne;const Jl=new X;var jg;const Wg=Symbol.for("apache-arrow/Vector"),Kg={},qg={};class ce{static isVector(e){return e?.[Wg]===!0}constructor(e){var n,i,r;const s=e[0]instanceof ce?e.flatMap(a=>a.data):e;if(s.length===0||s.some(a=>!(a instanceof he)))throw new TypeError("Vector constructor expects an Array of Data instances.");const o=(n=s[0])===null||n===void 0?void 0:n.type;switch(s.length){case 0:this._offsets=[0];break;case 1:{const{get:a,set:c,indexOf:l}=Kg[o.typeId],u=s[0];this.isValid=f=>Zl(u,f),this.get=f=>a(u,f),this.set=(f,h)=>c(u,f,h),this.indexOf=f=>l(u,f),this._offsets=[0,u.length];break}default:Object.setPrototypeOf(this,qg[o.typeId]),this._offsets=kg(s);break}this.data=s,this.type=o,this.stride=Zt(o),this.numChildren=(r=(i=o.children)===null||i===void 0?void 0:i.length)!==null&&r!==void 0?r:0,this.length=this._offsets.at(-1)}get byteLength(){return this.data.reduce((e,n)=>e+n.byteLength,0)}get nullable(){return cC(this.data)}get nullCount(){return Vg(this.data)}get ArrayType(){return this.type.ArrayType}get[Symbol.toStringTag](){return`${this.VectorName}<${this.type[Symbol.toStringTag]}>`}get VectorName(){return`${S[this.type.typeId]}Vector`}isValid(e){return!1}get(e){return null}at(e){return this.get(ql(e,this.length))}set(e,n){}indexOf(e,n){return-1}includes(e,n){return this.indexOf(e,n)>-1}[Symbol.iterator](){return Jl.visit(this)}concat(...e){return new ce(this.data.concat(e.flatMap(n=>n.data).flat(Number.POSITIVE_INFINITY)))}slice(e,n){return new ce(Fg(this,e,n,({data:i,_offsets:r},s,o)=>$g(i,r,s,o)))}toJSON(){return[...this]}toArray(){const{type:e,data:n,length:i,stride:r,ArrayType:s}=this;switch(e.typeId){case S.Int:case S.Float:case S.Decimal:case S.Time:case S.Timestamp:switch(n.length){case 0:return new s;case 1:return n[0].values.subarray(0,i*r);default:return n.reduce((o,{values:a,length:c})=>(o.array.set(a.subarray(0,c*r),o.offset),o.offset+=c*r,o),{array:new s(i*r),offset:0}).array}}return[...this]}toString(){return`[${[...this].join(",")}]`}getChild(e){var n;return this.getChildAt((n=this.type.children)===null||n===void 0?void 0:n.findIndex(i=>i.name===e))}getChildAt(e){return e>-1&&e<this.numChildren?new ce(this.data.map(({children:n})=>n[e])):null}get isMemoized(){return re.isDictionary(this.type)?this.data[0].dictionary.isMemoized:!1}memoize(){if(re.isDictionary(this.type)){const e=new to(this.data[0].dictionary),n=this.data.map(i=>{const r=i.clone();return r.dictionary=e,r});return new ce(n)}return new to(this)}unmemoize(){if(re.isDictionary(this.type)&&this.isMemoized){const e=this.data[0].dictionary.unmemoize(),n=this.data.map(i=>{const r=i.clone();return r.dictionary=e,r});return new ce(n)}return this}}jg=Symbol.toStringTag;ce[jg]=(t=>{t.type=re.prototype,t.data=[],t.length=0,t.stride=1,t.numChildren=0,t._offsets=new Uint32Array([0]),t[Symbol.isConcatSpreadable]=!0,t[Wg]=!0;const e=Object.keys(S).map(n=>S[n]).filter(n=>typeof n=="number"&&n!==S.NONE);for(const n of e){const i=wt.getVisitFnByTypeId(n),r=Dt.getVisitFnByTypeId(n),s=eo.getVisitFnByTypeId(n);Kg[n]={get:i,set:r,indexOf:s},qg[n]=Object.create(t,{isValid:{value:Qs(Zl)},get:{value:Qs(wt.getVisitFnByTypeId(n))},set:{value:Gg(Dt.getVisitFnByTypeId(n))},indexOf:{value:zg(eo.getVisitFnByTypeId(n))}})}return"Vector"})(ce.prototype);Object.defineProperty(ce,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===ce&&ce.isVector(e)}});class to extends ce{constructor(e){super(e.data);const n=this.get,i=this.set,r=this.slice,s=new Array(this.length);Object.defineProperty(this,"get",{value(o){const a=s[o];if(a!==void 0)return a;const c=n.call(this,o);return s[o]=c,c}}),Object.defineProperty(this,"set",{value(o,a){i.call(this,o,a),s[o]=a}}),Object.defineProperty(this,"slice",{value:(o,a)=>new to(r.call(this,o,a))}),Object.defineProperty(this,"isMemoized",{value:!0}),Object.defineProperty(this,"unmemoize",{value:()=>new ce(this.data)}),Object.defineProperty(this,"memoize",{value:()=>this})}}function Xg(t){if(t){if(t instanceof he)return new ce([t]);if(t instanceof ce)return new ce(t.data);if(t.type instanceof re)return new ce([Pe(t)]);if(Array.isArray(t))return new ce(t.flatMap(e=>hC(e)));if(ArrayBuffer.isView(t)){t instanceof DataView&&(t=new Uint8Array(t.buffer));const e={offset:0,length:t.length,nullCount:-1,data:t};if(t instanceof Int8Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new km}))]);if(t instanceof Int16Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new $m}))]);if(t instanceof Int32Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new Cl}))]);if(t instanceof BigInt64Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new Il}))]);if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)return new ce([Pe(Object.assign(Object.assign({},e),{type:new Gm}))]);if(t instanceof Uint16Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new zm}))]);if(t instanceof Uint32Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new Hm}))]);if(t instanceof BigUint64Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new jm}))]);if(t instanceof Float32Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new Wm}))]);if(t instanceof Float64Array)return new ce([Pe(Object.assign(Object.assign({},e),{type:new kr}))]);throw new Error("Unrecognized input")}}throw new Error("Unrecognized input")}function hC(t){return t instanceof he?[t]:t instanceof ce?t.data:Xg(t).data}function dC(t){if(!t||t.length<=0)return function(r){return!0};let e="";const n=t.filter(i=>i===i);return n.length>0&&(e=`
    switch (x) {${n.map(i=>`
        case ${pC(i)}:`).join("")}
            return false;
    }`),t.length!==n.length&&(e=`if (x !== x) return false;
${e}`),new Function("x",`${e}
return true;`)}function pC(t){return typeof t!="bigint"?qn(t):`${qn(t)}n`}function ya(t,e){const n=Math.ceil(t)*e-1;return(n-n%64+64||64)/e}function Fh(t,e=0){return t.length>=e?t.subarray(0,e):eA(new t.constructor(e),t,0)}class Xn{constructor(e,n=0,i=1){this.length=Math.ceil(n/i),this.buffer=new e(this.length),this.stride=i,this.BYTES_PER_ELEMENT=e.BYTES_PER_ELEMENT,this.ArrayType=e}get byteLength(){return Math.ceil(this.length*this.stride)*this.BYTES_PER_ELEMENT}get reservedLength(){return this.buffer.length/this.stride}get reservedByteLength(){return this.buffer.byteLength}set(e,n){return this}append(e){return this.set(this.length,e)}reserve(e){if(e>0){this.length+=e;const n=this.stride,i=this.length*n,r=this.buffer.length;i>=r&&this._resize(r===0?ya(i*1,this.BYTES_PER_ELEMENT):ya(i*2,this.BYTES_PER_ELEMENT))}return this}flush(e=this.length){e=ya(e*this.stride,this.BYTES_PER_ELEMENT);const n=Fh(this.buffer,e);return this.clear(),n}clear(){return this.length=0,this.buffer=new this.ArrayType,this}_resize(e){return this.buffer=Fh(this.buffer,e)}}class $r extends Xn{last(){return this.get(this.length-1)}get(e){return this.buffer[e]}set(e,n){return this.reserve(e-this.length+1),this.buffer[e*this.stride]=n,this}}class Yg extends $r{constructor(){super(Uint8Array,0,1/8),this.numValid=0}get numInvalid(){return this.length-this.numValid}get(e){return this.buffer[e>>3]>>e%8&1}set(e,n){const{buffer:i}=this.reserve(e-this.length+1),r=e>>3,s=e%8,o=i[r]>>s&1;return n?o===0&&(i[r]|=1<<s,++this.numValid):o===1&&(i[r]&=~(1<<s),--this.numValid),this}clear(){return this.numValid=0,super.clear()}}class Ql extends $r{constructor(e){super(e.OffsetArrayType,1,1)}append(e){return this.set(this.length-1,e)}set(e,n){const i=this.length-1,r=this.reserve(e-i+1).buffer;return i<e++&&i>=0&&r.fill(r[i],i,e),r[e]=r[e-1]+n,this}flush(e=this.length-1){return e>this.length&&this.set(e-1,this.BYTES_PER_ELEMENT>4?BigInt(0):0),super.flush(e+1)}}class pt{static throughNode(e){throw new Error('"throughNode" not available in this environment')}static throughDOM(e){throw new Error('"throughDOM" not available in this environment')}constructor({type:e,nullValues:n}){this.length=0,this.finished=!1,this.type=e,this.children=[],this.nullValues=n,this.stride=Zt(e),this._nulls=new Yg,n&&n.length>0&&(this._isValid=dC(n))}toVector(){return new ce([this.flush()])}get ArrayType(){return this.type.ArrayType}get nullCount(){return this._nulls.numInvalid}get numChildren(){return this.children.length}get byteLength(){let e=0;const{_offsets:n,_values:i,_nulls:r,_typeIds:s,children:o}=this;return n&&(e+=n.byteLength),i&&(e+=i.byteLength),r&&(e+=r.byteLength),s&&(e+=s.byteLength),o.reduce((a,c)=>a+c.byteLength,e)}get reservedLength(){return this._nulls.reservedLength}get reservedByteLength(){let e=0;return this._offsets&&(e+=this._offsets.reservedByteLength),this._values&&(e+=this._values.reservedByteLength),this._nulls&&(e+=this._nulls.reservedByteLength),this._typeIds&&(e+=this._typeIds.reservedByteLength),this.children.reduce((n,i)=>n+i.reservedByteLength,e)}get valueOffsets(){return this._offsets?this._offsets.buffer:null}get values(){return this._values?this._values.buffer:null}get nullBitmap(){return this._nulls?this._nulls.buffer:null}get typeIds(){return this._typeIds?this._typeIds.buffer:null}append(e){return this.set(this.length,e)}isValid(e){return this._isValid(e)}set(e,n){return this.setValid(e,this.isValid(n))&&this.setValue(e,n),this}setValue(e,n){this._setValue(this,e,n)}setValid(e,n){return this.length=this._nulls.set(e,+n).length,n}addChild(e,n=`${this.numChildren}`){throw new Error(`Cannot append children to non-nested type "${this.type}"`)}getChildAt(e){return this.children[e]||null}flush(){let e,n,i,r;const{type:s,length:o,nullCount:a,_typeIds:c,_offsets:l,_values:u,_nulls:f}=this;(n=c?.flush(o))?r=l?.flush(o):(r=l?.flush(o))?e=u?.flush(l.last()):e=u?.flush(o),a>0&&(i=f?.flush(o));const h=this.children.map(d=>d.flush());return this.clear(),Pe({type:s,length:o,nullCount:a,children:h,child:h[0],data:e,typeIds:n,nullBitmap:i,valueOffsets:r})}finish(){this.finished=!0;for(const e of this.children)e.finish();return this}clear(){var e,n,i,r;this.length=0,(e=this._nulls)===null||e===void 0||e.clear(),(n=this._values)===null||n===void 0||n.clear(),(i=this._offsets)===null||i===void 0||i.clear(),(r=this._typeIds)===null||r===void 0||r.clear();for(const s of this.children)s.clear();return this}}pt.prototype.length=1;pt.prototype.stride=1;pt.prototype.children=null;pt.prototype.finished=!1;pt.prototype.nullValues=null;pt.prototype._isValid=()=>!0;class yn extends pt{constructor(e){super(e),this._values=new $r(this.ArrayType,0,this.stride)}setValue(e,n){const i=this._values;return i.reserve(e-i.length+1),super.setValue(e,n)}}class Jn extends pt{constructor(e){super(e),this._pendingLength=0,this._offsets=new Ql(e.type)}setValue(e,n){const i=this._pending||(this._pending=new Map),r=i.get(e);r&&(this._pendingLength-=r.length),this._pendingLength+=n instanceof wo?n[Gn].length:n.length,i.set(e,n)}setValid(e,n){return super.setValid(e,n)?!0:((this._pending||(this._pending=new Map)).set(e,void 0),!1)}clear(){return this._pendingLength=0,this._pending=void 0,super.clear()}flush(){return this._flush(),super.flush()}finish(){return this._flush(),super.finish()}_flush(){const e=this._pending,n=this._pendingLength;return this._pendingLength=0,this._pending=void 0,e&&e.size>0&&this._flushPending(e,n),this}}const Zg=Symbol.for("apache-arrow/Schema"),Jg=Symbol.for("apache-arrow/Field");class Oe{static isSchema(e){return e?.[Zg]===!0}constructor(e=[],n,i,r=mc.V5){this.fields=e||[],this.metadata=n||new Map,i||(i=Mc(this.fields)),this.dictionaries=i,this.metadataVersion=r}get[Symbol.toStringTag](){return"Schema"}get names(){return this.fields.map(e=>e.name)}toString(){return`Schema<{ ${this.fields.map((e,n)=>`${n}: ${e}`).join(", ")} }>`}select(e){const n=new Set(e),i=this.fields.filter(r=>n.has(r.name));return new Oe(i,this.metadata)}selectAt(e){const n=e.map(i=>this.fields[i]).filter(Boolean);return new Oe(n,this.metadata)}assign(...e){const n=e[0]instanceof Oe?e[0]:Array.isArray(e[0])?new Oe(e[0]):new Oe(e),i=[...this.fields],r=vs(vs(new Map,this.metadata),n.metadata),s=n.fields.filter(a=>{const c=i.findIndex(l=>l.name===a.name);return~c?(i[c]=a.clone({metadata:vs(vs(new Map,i[c].metadata),a.metadata)}))&&!1:!0}),o=Mc(s,new Map);return new Oe([...i,...s],r,new Map([...this.dictionaries,...o]))}}Oe.prototype.fields=null;Oe.prototype.metadata=null;Oe.prototype.dictionaries=null;Oe.prototype[Zg]=!0;Object.defineProperty(Oe,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===Oe&&Oe.isSchema(e)}});class Le{static isField(e){return e?.[Jg]===!0}static new(...e){let[n,i,r,s]=e;return e[0]&&typeof e[0]=="object"&&({name:n}=e[0],i===void 0&&(i=e[0].type),r===void 0&&(r=e[0].nullable),s===void 0&&(s=e[0].metadata)),new Le(`${n}`,i,r,s)}constructor(e,n,i=!1,r){this.name=e,this.type=n,this.nullable=i,this.metadata=r||new Map}get typeId(){return this.type.typeId}get[Symbol.toStringTag](){return"Field"}toString(){return`${this.name}: ${this.type}`}clone(...e){let[n,i,r,s]=e;return!e[0]||typeof e[0]!="object"?[n=this.name,i=this.type,r=this.nullable,s=this.metadata]=e:{name:n=this.name,type:i=this.type,nullable:r=this.nullable,metadata:s=this.metadata}=e[0],Le.new(n,i,r,s)}}Le.prototype.type=null;Le.prototype.name=null;Le.prototype.nullable=null;Le.prototype.metadata=null;Le.prototype[Jg]=!0;Object.defineProperty(Le,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===Le&&Le.isField(e)}});function vs(t,e){return new Map([...t||new Map,...e||new Map])}function Mc(t,e=new Map){for(let n=-1,i=t.length;++n<i;){const s=t[n].type;if(re.isDictionary(s)){if(!e.has(s.id))e.set(s.id,s.dictionary);else if(e.get(s.id)!==s.dictionary)throw new Error("Cannot create Schema containing two different dictionaries with the same Id")}s.children&&s.children.length>0&&Mc(s.children,e)}return e}class Qg extends Jn{constructor(e){super(e),this._values=new Xn(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,n){return super.setValue(e,Ae(n))}_flushPending(e,n){const i=this._offsets,r=this._values.reserve(n).buffer;let s=0;for(const[o,a]of e)if(a===void 0)i.set(o,0);else{const c=a.length;r.set(a,s),i.set(o,c),s+=c}}}class e0 extends Jn{constructor(e){super(e),this._values=new Xn(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,n){return super.setValue(e,Ae(n))}_flushPending(e,n){const i=this._offsets,r=this._values.reserve(n).buffer;let s=0;for(const[o,a]of e)if(a===void 0)i.set(o,BigInt(0));else{const c=a.length;r.set(a,s),i.set(o,BigInt(c)),s+=c}}}class mC extends pt{constructor(e){super(e),this._values=new Yg}setValue(e,n){this._values.set(e,+n)}}class To extends yn{}To.prototype._setValue=ng;class t0 extends To{}t0.prototype._setValue=Ll;class n0 extends To{}n0.prototype._setValue=Rl;class i0 extends yn{}i0.prototype._setValue=sg;class gC extends pt{constructor({type:e,nullValues:n,dictionaryHashFunction:i}){super({type:new Js(e.dictionary,e.indices,e.id,e.isOrdered)}),this._nulls=null,this._dictionaryOffset=0,this._keysToIndices=Object.create(null),this.indices=no({type:this.type.indices,nullValues:n}),this.dictionary=no({type:this.type.dictionary,nullValues:null}),typeof i=="function"&&(this.valueToKey=i)}get values(){return this.indices.values}get nullCount(){return this.indices.nullCount}get nullBitmap(){return this.indices.nullBitmap}get byteLength(){return this.indices.byteLength+this.dictionary.byteLength}get reservedLength(){return this.indices.reservedLength+this.dictionary.reservedLength}get reservedByteLength(){return this.indices.reservedByteLength+this.dictionary.reservedByteLength}isValid(e){return this.indices.isValid(e)}setValid(e,n){const i=this.indices;return n=i.setValid(e,n),this.length=i.length,n}setValue(e,n){const i=this._keysToIndices,r=this.valueToKey(n);let s=i[r];return s===void 0&&(i[r]=s=this._dictionaryOffset+this.dictionary.append(n).length-1),this.indices.setValue(e,s)}flush(){const e=this.type,n=this._dictionary,i=this.dictionary.toVector(),r=this.indices.flush().clone(e);return r.dictionary=n?n.concat(i):i,this.finished||(this._dictionaryOffset+=i.length),this._dictionary=r.dictionary,this.clear(),r}finish(){return this.indices.finish(),this.dictionary.finish(),this._dictionaryOffset=0,this._keysToIndices=Object.create(null),super.finish()}clear(){return this.indices.clear(),this.dictionary.clear(),super.clear()}valueToKey(e){return typeof e=="string"?e:`${e}`}}class r0 extends yn{}r0.prototype._setValue=Jm;class yC extends pt{setValue(e,n){const[i]=this.children,r=e*this.stride;for(let s=-1,o=this.stride;++s<o;)i.set(r+s,n[s])}setValid(e,n){return super.setValid(e,n)||this.children[0].setValid((e+1)*this.stride-1,!1),n}addChild(e,n="0"){if(this.numChildren>0)throw new Error("FixedSizeListBuilder can only have one child.");const i=this.children.push(e);return this.type=new cn(this.type.listSize,new Le(n,e.type,!0)),i}}class Ao extends yn{setValue(e,n){this._values.set(e,n)}}class bC extends Ao{setValue(e,n){super.setValue(e,Xm(n))}}class vC extends Ao{}class _C extends Ao{}class Gr extends yn{}Gr.prototype._setValue=lg;class s0 extends Gr{}s0.prototype._setValue=kl;class o0 extends Gr{}o0.prototype._setValue=$l;class a0 extends Gr{}a0.prototype._setValue=Gl;class Di extends yn{}Di.prototype._setValue=ug;class c0 extends Di{}c0.prototype._setValue=zl;class l0 extends Di{}l0.prototype._setValue=Hl;class u0 extends Di{}u0.prototype._setValue=jl;class f0 extends Di{}f0.prototype._setValue=Wl;class bn extends yn{setValue(e,n){this._values.set(e,n)}}class xC extends bn{}class SC extends bn{}class wC extends bn{}class MC extends bn{}class TC extends bn{}class AC extends bn{}class CC extends bn{}class IC extends bn{}class EC extends Jn{constructor(e){super(e),this._offsets=new Ql(e.type)}addChild(e,n="0"){if(this.numChildren>0)throw new Error("ListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new Ht(new Le(n,e.type,!0)),this.numChildren-1}_flushPending(e){const n=this._offsets,[i]=this.children;for(const[r,s]of e)if(typeof s>"u")n.set(r,0);else{const o=s,a=o.length,c=n.set(r,a).buffer[r];for(let l=-1;++l<a;)i.set(c+l,o[l])}}}class LC extends Jn{constructor(e){super(e),this._offsets=new Ql(e.type)}addChild(e,n="0"){if(this.numChildren>0)throw new Error("LargeListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new vc(new Le(n,e.type,!0)),this.numChildren-1}_flushPending(e){const n=this._offsets,[i]=this.children;for(const[r,s]of e)if(typeof s>"u")n.set(r,BigInt(0));else{const o=s,a=o.length,c=nt(n.set(r,BigInt(a)).buffer[r]);for(let l=-1;++l<a;)i.set(c+l,o[l])}}}class RC extends Jn{set(e,n){return super.set(e,n)}setValue(e,n){const i=n instanceof Map?n:new Map(Object.entries(n)),r=this._pending||(this._pending=new Map),s=r.get(e);s&&(this._pendingLength-=s.size),this._pendingLength+=i.size,r.set(e,i)}addChild(e,n=`${this.numChildren}`){if(this.numChildren>0)throw new Error("ListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new xc(new Le(n,e.type,!0),this.type.keysSorted),this.numChildren-1}_flushPending(e){const n=this._offsets,[i]=this.children;for(const[r,s]of e)if(s===void 0)n.set(r,0);else{let{[r]:o,[r+1]:a}=n.set(r,s.size).buffer;for(const c of s.entries())if(i.set(o,c),++o>=a)break}}}class PC extends pt{setValue(e,n){}setValid(e,n){return this.length=Math.max(e+1,this.length),n}}class NC extends pt{setValue(e,n){const{children:i,type:r}=this;switch(Array.isArray(n)||n.constructor){case!0:return r.children.forEach((s,o)=>i[o].set(e,n[o]));case Map:return r.children.forEach((s,o)=>i[o].set(e,n.get(s.name)));default:return r.children.forEach((s,o)=>i[o].set(e,n[s.name]))}}setValid(e,n){return super.setValid(e,n)||this.children.forEach(i=>i.setValid(e,n)),n}addChild(e,n=`${this.numChildren}`){const i=this.children.push(e);return this.type=new Ct([...this.type.children,new Le(n,e.type,!0)]),i}}class Ui extends yn{}Ui.prototype._setValue=ig;class h0 extends Ui{}h0.prototype._setValue=Pl;class d0 extends Ui{}d0.prototype._setValue=Nl;class p0 extends Ui{}p0.prototype._setValue=Bl;class m0 extends Ui{}m0.prototype._setValue=Ol;class Vi extends yn{}Vi.prototype._setValue=rg;class g0 extends Vi{}g0.prototype._setValue=Fl;class y0 extends Vi{}y0.prototype._setValue=Dl;class b0 extends Vi{}b0.prototype._setValue=Ul;class v0 extends Vi{}v0.prototype._setValue=Vl;class eu extends pt{constructor(e){super(e),this._typeIds=new $r(Int8Array,0,1),typeof e.valueToChildTypeId=="function"&&(this._valueToChildTypeId=e.valueToChildTypeId)}get typeIdToChildIndex(){return this.type.typeIdToChildIndex}append(e,n){return this.set(this.length,e,n)}set(e,n,i){return i===void 0&&(i=this._valueToChildTypeId(this,n,e)),this.setValue(e,n,i),this}setValue(e,n,i){this._typeIds.set(e,i);const r=this.type.typeIdToChildIndex[i],s=this.children[r];s?.set(e,n),this.length=Math.max(e+1,this.length)}addChild(e,n=`${this.children.length}`){const i=this.children.push(e),{type:{children:r,mode:s,typeIds:o}}=this,a=[...r,new Le(n,e.type)];return this.type=new _c(s,[...o,i],a),i}_valueToChildTypeId(e,n,i){throw new Error("Cannot map UnionBuilder value to child typeId. Pass the `childTypeId` as the second argument to unionBuilder.append(), or supply a `valueToChildTypeId` function as part of the UnionBuilder constructor options.")}}class BC extends eu{}class OC extends eu{constructor(e){super(e),this._offsets=new $r(Int32Array)}setValue(e,n,i){const r=this._typeIds.set(e,i).buffer[e],s=this.getChildAt(this.type.typeIdToChildIndex[r]),o=this._offsets.set(e,s.length).buffer[e];s?.set(o,n),this.length=Math.max(e+1,this.length)}}class _0 extends Jn{constructor(e){super(e),this._values=new Xn(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,n){return super.setValue(e,Oi(n))}_flushPending(e,n){}}_0.prototype._flushPending=Qg.prototype._flushPending;class x0 extends Jn{constructor(e){super(e),this._values=new Xn(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,n){return super.setValue(e,Oi(n))}_flushPending(e,n){}}x0.prototype._flushPending=e0.prototype._flushPending;class S0 extends pt{constructor(e){super(e),this._variadicBuffers=[],this._currentBuffer=null,this._currentBufferIndex=0,this._currentBufferOffset=0,this._bufferSize=32*1024*1024,this._views=new Xn(Uint8Array)}get byteLength(){let e=0;this._views&&(e+=this._views.byteLength),this._nulls&&(e+=this._nulls.byteLength);for(const n of this._variadicBuffers)e+=n.byteLength;return this._currentBuffer&&(e+=this._currentBuffer.byteLength),e}setValue(e,n){return this.writeBinaryValue(e,this.encodeValue(n))}writeBinaryValue(e,n){const i=n.length,r=(e+1)*xe.ELEMENT_WIDTH,s=this._views.length;r>s&&this._views.reserve(r-s);const o=this._views.buffer,a=e*xe.ELEMENT_WIDTH,c=new DataView(o.buffer,o.byteOffset+a,xe.ELEMENT_WIDTH);if(c.setInt32(xe.LENGTH_OFFSET,i,!0),i<=xe.INLINE_CAPACITY){o.set(n,a+xe.INLINE_OFFSET);for(let l=i;l<xe.INLINE_CAPACITY;l++)o[a+xe.INLINE_OFFSET+l]=0}else{const l=new DataView(n.buffer,n.byteOffset,Math.min(4,i));c.setUint32(xe.INLINE_OFFSET,l.getUint32(0,!0),!0),(!this._currentBuffer||this._currentBufferOffset+i>this._bufferSize)&&(this._currentBuffer&&this._variadicBuffers.push(this._currentBuffer.buffer.slice(0,this._currentBufferOffset)),this._currentBuffer=new Xn(Uint8Array),this._currentBufferIndex=this._variadicBuffers.length,this._currentBufferOffset=0),this._currentBuffer.reserve(i).buffer.set(n,this._currentBufferOffset),c.setInt32(xe.BUFFER_INDEX_OFFSET,this._currentBufferIndex,!0),c.setInt32(xe.BUFFER_OFFSET_OFFSET,this._currentBufferOffset,!0),this._currentBufferOffset+=i}return this}encodeValue(e){return Ae(e)}setValid(e,n){const i=(e+1)*xe.ELEMENT_WIDTH,r=this._views.length;i>r&&this._views.reserve(i-r);const s=super.setValid(e,n);if(!s){const o=this._views.buffer,a=e*xe.ELEMENT_WIDTH;for(let c=0;c<xe.ELEMENT_WIDTH;c++)o[a+c]=0}return s}clear(){return this._variadicBuffers=[],this._currentBuffer=null,this._currentBufferIndex=0,this._currentBufferOffset=0,this._views.clear(),super.clear()}flush(){const{type:e,length:n,nullCount:i,_views:r,_nulls:s}=this;this._currentBuffer&&this._currentBufferOffset>0&&(this._variadicBuffers.push(this._currentBuffer.buffer.slice(0,this._currentBufferOffset)),this._currentBuffer=null,this._currentBufferOffset=0);const o=r.flush(n*xe.ELEMENT_WIDTH),a=i>0?s.flush(n):void 0,c=this._variadicBuffers.slice();return this._variadicBuffers=[],this._currentBufferIndex=0,this.clear(),Pe({type:e,length:n,nullCount:i,nullBitmap:a,views:o,variadicBuffers:c})}finish(){return this.finished=!0,this}}class FC extends S0{constructor(e){super(e)}setValue(e,n){return this.writeBinaryValue(e,Oi(n))}}class DC extends de{visitNull(){return PC}visitBool(){return mC}visitInt(){return bn}visitInt8(){return xC}visitInt16(){return SC}visitInt32(){return wC}visitInt64(){return MC}visitUint8(){return TC}visitUint16(){return AC}visitUint32(){return CC}visitUint64(){return IC}visitFloat(){return Ao}visitFloat16(){return bC}visitFloat32(){return vC}visitFloat64(){return _C}visitUtf8(){return _0}visitLargeUtf8(){return x0}visitBinary(){return Qg}visitLargeBinary(){return e0}visitFixedSizeBinary(){return r0}visitDate(){return To}visitDateDay(){return t0}visitDateMillisecond(){return n0}visitTimestamp(){return Ui}visitTimestampSecond(){return h0}visitTimestampMillisecond(){return d0}visitTimestampMicrosecond(){return p0}visitTimestampNanosecond(){return m0}visitTime(){return Vi}visitTimeSecond(){return g0}visitTimeMillisecond(){return y0}visitTimeMicrosecond(){return b0}visitTimeNanosecond(){return v0}visitDecimal(){return i0}visitList(){return EC}visitLargeList(){return LC}visitStruct(){return NC}visitUnion(){return eu}visitDenseUnion(){return OC}visitSparseUnion(){return BC}visitDictionary(){return gC}visitInterval(){return Gr}visitIntervalDayTime(){return s0}visitIntervalYearMonth(){return o0}visitIntervalMonthDayNano(){return a0}visitDuration(){return Di}visitDurationSecond(){return c0}visitDurationMillisecond(){return l0}visitDurationMicrosecond(){return u0}visitDurationNanosecond(){return f0}visitFixedSizeList(){return yC}visitMap(){return RC}visitBinaryView(){return S0}visitUtf8View(){return FC}}const UC=new DC;class Y extends de{compareSchemas(e,n){return e===n||n instanceof e.constructor&&this.compareManyFields(e.fields,n.fields)}compareManyFields(e,n){return e===n||Array.isArray(e)&&Array.isArray(n)&&e.length===n.length&&e.every((i,r)=>this.compareFields(i,n[r]))}compareFields(e,n){return e===n||n instanceof e.constructor&&e.name===n.name&&e.nullable===n.nullable&&this.visit(e.type,n.type)}}function mt(t,e){return e instanceof t.constructor}function vn(t,e){return t===e||mt(t,e)}function _n(t,e){return t===e||mt(t,e)&&t.bitWidth===e.bitWidth&&t.isSigned===e.isSigned}function Co(t,e){return t===e||mt(t,e)&&t.precision===e.precision}function VC(t,e){return t===e||mt(t,e)&&t.byteWidth===e.byteWidth}function tu(t,e){return t===e||mt(t,e)&&t.unit===e.unit}function zr(t,e){return t===e||mt(t,e)&&t.unit===e.unit&&t.timezone===e.timezone}function Hr(t,e){return t===e||mt(t,e)&&t.unit===e.unit&&t.bitWidth===e.bitWidth}function w0(t,e){return t===e||mt(t,e)&&t.children.length===e.children.length&&pn.compareManyFields(t.children,e.children)}function kC(t,e){return t===e||mt(t,e)&&t.children.length===e.children.length&&pn.compareManyFields(t.children,e.children)}function nu(t,e){return t===e||mt(t,e)&&t.mode===e.mode&&t.typeIds.every((n,i)=>n===e.typeIds[i])&&pn.compareManyFields(t.children,e.children)}function $C(t,e){return t===e||mt(t,e)&&t.id===e.id&&t.isOrdered===e.isOrdered&&pn.visit(t.indices,e.indices)&&pn.visit(t.dictionary,e.dictionary)}function Io(t,e){return t===e||mt(t,e)&&t.unit===e.unit}function jr(t,e){return t===e||mt(t,e)&&t.unit===e.unit}function GC(t,e){return t===e||mt(t,e)&&t.listSize===e.listSize&&t.children.length===e.children.length&&pn.compareManyFields(t.children,e.children)}function zC(t,e){return t===e||mt(t,e)&&t.keysSorted===e.keysSorted&&t.children.length===e.children.length&&pn.compareManyFields(t.children,e.children)}Y.prototype.visitNull=vn;Y.prototype.visitBool=vn;Y.prototype.visitInt=_n;Y.prototype.visitInt8=_n;Y.prototype.visitInt16=_n;Y.prototype.visitInt32=_n;Y.prototype.visitInt64=_n;Y.prototype.visitUint8=_n;Y.prototype.visitUint16=_n;Y.prototype.visitUint32=_n;Y.prototype.visitUint64=_n;Y.prototype.visitFloat=Co;Y.prototype.visitFloat16=Co;Y.prototype.visitFloat32=Co;Y.prototype.visitFloat64=Co;Y.prototype.visitUtf8=vn;Y.prototype.visitLargeUtf8=vn;Y.prototype.visitUtf8View=vn;Y.prototype.visitBinary=vn;Y.prototype.visitLargeBinary=vn;Y.prototype.visitBinaryView=vn;Y.prototype.visitFixedSizeBinary=VC;Y.prototype.visitDate=tu;Y.prototype.visitDateDay=tu;Y.prototype.visitDateMillisecond=tu;Y.prototype.visitTimestamp=zr;Y.prototype.visitTimestampSecond=zr;Y.prototype.visitTimestampMillisecond=zr;Y.prototype.visitTimestampMicrosecond=zr;Y.prototype.visitTimestampNanosecond=zr;Y.prototype.visitTime=Hr;Y.prototype.visitTimeSecond=Hr;Y.prototype.visitTimeMillisecond=Hr;Y.prototype.visitTimeMicrosecond=Hr;Y.prototype.visitTimeNanosecond=Hr;Y.prototype.visitDecimal=vn;Y.prototype.visitList=w0;Y.prototype.visitLargeList=w0;Y.prototype.visitStruct=kC;Y.prototype.visitUnion=nu;Y.prototype.visitDenseUnion=nu;Y.prototype.visitSparseUnion=nu;Y.prototype.visitDictionary=$C;Y.prototype.visitInterval=Io;Y.prototype.visitIntervalDayTime=Io;Y.prototype.visitIntervalYearMonth=Io;Y.prototype.visitIntervalMonthDayNano=Io;Y.prototype.visitDuration=jr;Y.prototype.visitDurationSecond=jr;Y.prototype.visitDurationMillisecond=jr;Y.prototype.visitDurationMicrosecond=jr;Y.prototype.visitDurationNanosecond=jr;Y.prototype.visitFixedSizeList=GC;Y.prototype.visitMap=zC;const pn=new Y;function HC(t,e){return pn.compareSchemas(t,e)}function jC(t,e){return pn.visit(t,e)}function no(t){const e=t.type,n=new(UC.getVisitFn(e)())(t);if(e.children&&e.children.length>0){const i=t.children||[],r={nullValues:t.nullValues},s=Array.isArray(i)?((o,a)=>i[a]||r):(({name:o})=>i[o]||r);for(const[o,a]of e.children.entries()){const{type:c}=a,l=s(a,o);n.children.push(no(Object.assign(Object.assign({},l),{type:c})))}}return n}function M0(t,e){if(t instanceof he||t instanceof ce||t.type instanceof re||ArrayBuffer.isView(t))return Xg(t);const n={type:e??Os(t),nullValues:[null]},i=[...WC(n)(t)],r=i.length===1?i[0]:i.reduce((s,o)=>s.concat(o));return re.isDictionary(r.type)?r.memoize():r}function Os(t){if(t.length===0)return new Cr;let e=0,n=0,i=0,r=0,s=0,o=0,a=0,c=0;for(const l of t){if(l==null){++e;continue}switch(typeof l){case"bigint":++o;continue;case"boolean":++a;continue;case"number":++r;continue;case"string":++s;continue;case"object":Array.isArray(l)?++n:Object.prototype.toString.call(l)==="[object Date]"?++c:++i;continue}throw new TypeError("Unable to infer Vector type from input values, explicit type declaration expected.")}if(r+e===t.length)return new kr;if(s+e===t.length)return new Js(new gc,new Cl);if(o+e===t.length)return new Il;if(a+e===t.length)return new yc;if(c+e===t.length)return new aA;if(n+e===t.length){const l=t,u=Os(l[l.findIndex(f=>f!=null)]);if(l.every(f=>f==null||jC(u,Os(f))))return new Ht(new Le("",u,!0))}else if(i+e===t.length){const l=new Map;for(const u of t)for(const f of Object.keys(u))!l.has(f)&&u[f]!=null&&l.set(f,new Le(f,Os([u[f]]),!0));return new Ct([...l.values()])}throw new TypeError("Unable to infer Vector type from input values, explicit type declaration expected.")}function WC(t){const{["queueingStrategy"]:e="count"}=t,{["highWaterMark"]:n=e!=="bytes"?Number.POSITIVE_INFINITY:Math.pow(2,14)}=t,i=e!=="bytes"?"length":"byteLength";return function*(r){let s=0;const o=no(t);for(const a of r)o.append(a)[i]>=n&&++s&&(yield o.toVector());(o.finish().length>0||s===0)&&(yield o.toVector())}}function ba(t,e){return KC(t,e.map(n=>n.data.concat()))}function KC(t,e){const n=[...t.fields],i=[],r={numBatches:e.reduce((f,h)=>Math.max(f,h.length),0)};let s=0,o=0,a=-1;const c=e.length;let l,u=[];for(;r.numBatches-- >0;){for(o=Number.POSITIVE_INFINITY,a=-1;++a<c;)u[a]=l=e[a].shift(),o=Math.min(o,l?l.length:o);Number.isFinite(o)&&(u=qC(n,o,u,e,r),o>0&&(i[s++]=Pe({type:new Ct(n),length:o,nullCount:0,children:u.slice()})))}return[t=t.assign(n),i.map(f=>new st(t,f))]}function qC(t,e,n,i,r){var s;const o=(e+63&-64)>>3;for(let a=-1,c=i.length;++a<c;){const l=n[a],u=l?.length;if(u>=e)u===e?n[a]=l:(n[a]=l.slice(0,e),r.numBatches=Math.max(r.numBatches,i[a].unshift(l.slice(e,u-e))));else{const f=t[a];t[a]=f.clone({nullable:!0}),n[a]=(s=l?._changeLengthAndBackfillNullBitmap(e))!==null&&s!==void 0?s:Pe({type:f.type,length:e,nullCount:e,nullBitmap:new Uint8Array(o)})}}return n}var T0;const A0=Symbol.for("apache-arrow/Table");class St{static isTable(e){return e?.[A0]===!0}constructor(...e){var n,i;if(e.length===0)return this.batches=[],this.schema=new Oe([]),this._offsets=[0],this;let r,s;e[0]instanceof Oe&&(r=e.shift()),e.at(-1)instanceof Uint32Array&&(s=e.pop());const o=c=>{if(c){if(c instanceof st)return[c];if(c instanceof St)return c.batches;if(c instanceof he){if(c.type instanceof Ct)return[new st(new Oe(c.type.children),c)]}else{if(Array.isArray(c))return c.flatMap(l=>o(l));if(typeof c[Symbol.iterator]=="function")return[...c].flatMap(l=>o(l));if(typeof c=="object"){const l=Object.keys(c),u=l.map(d=>new ce([c[d]])),f=r??new Oe(l.map((d,p)=>new Le(String(d),u[p].type,u[p].nullable))),[,h]=ba(f,u);return h.length===0?[new st(c)]:h}}}return[]},a=e.flatMap(c=>o(c));if(r=(i=r??((n=a[0])===null||n===void 0?void 0:n.schema))!==null&&i!==void 0?i:new Oe([]),!(r instanceof Oe))throw new TypeError("Table constructor expects a [Schema, RecordBatch[]] pair.");for(const c of a){if(!(c instanceof st))throw new TypeError("Table constructor expects a [Schema, RecordBatch[]] pair.");if(!HC(r,c.schema))throw new TypeError("Table and inner RecordBatch schemas must be equivalent.")}this.schema=r,this.batches=a,this._offsets=s??kg(this.data)}get data(){return this.batches.map(({data:e})=>e)}get numCols(){return this.schema.fields.length}get numRows(){return this.data.reduce((e,n)=>e+n.length,0)}get nullCount(){return this._nullCount===-1&&(this._nullCount=Vg(this.data)),this._nullCount}isValid(e){return!1}get(e){return null}at(e){return this.get(ql(e,this.numRows))}set(e,n){}indexOf(e,n){return-1}[Symbol.iterator](){return this.batches.length>0?Jl.visit(new ce(this.data)):new Array(0)[Symbol.iterator]()}toArray(){return[...this]}toString(){return`[
  ${this.toArray().join(`,
  `)}
]`}concat(...e){const n=this.schema,i=this.data.concat(e.flatMap(({data:r})=>r));return new St(n,i.map(r=>new st(n,r)))}slice(e,n){const i=this.schema;[e,n]=Fg({length:this.numRows},e,n);const r=$g(this.data,this._offsets,e,n);return new St(i,r.map(s=>new st(i,s)))}getChild(e){return this.getChildAt(this.schema.fields.findIndex(n=>n.name===e))}getChildAt(e){if(e>-1&&e<this.schema.fields.length){const n=this.data.map(i=>i.children[e]);if(n.length===0){const{type:i}=this.schema.fields[e],r=Pe({type:i,length:0,nullCount:0});n.push(r._changeLengthAndBackfillNullBitmap(this.numRows))}return new ce(n)}return null}setChild(e,n){var i;return this.setChildAt((i=this.schema.fields)===null||i===void 0?void 0:i.findIndex(r=>r.name===e),n)}setChildAt(e,n){let i=this.schema,r=[...this.batches];if(e>-1&&e<this.numCols){n||(n=new ce([Pe({type:new Cr,length:this.numRows})]));const s=i.fields.slice(),o=s[e].clone({type:n.type}),a=this.schema.fields.map((c,l)=>this.getChildAt(l));[s[e],a[e]]=[o,n],[i,r]=ba(i,a)}return new St(i,r)}select(e){const n=this.schema.fields.reduce((i,r,s)=>i.set(r.name,s),new Map);return this.selectAt(e.map(i=>n.get(i)).filter(i=>i>-1))}selectAt(e){const n=this.schema.selectAt(e),i=this.batches.map(r=>r.selectAt(e));return new St(n,i)}assign(e){const n=this.schema.fields,[i,r]=e.schema.fields.reduce((a,c,l)=>{const[u,f]=a,h=n.findIndex(d=>d.name===c.name);return~h?f[h]=l:u.push(l),a},[[],[]]),s=this.schema.assign(e.schema),o=[...n.map((a,c)=>[c,r[c]]).map(([a,c])=>c===void 0?this.getChildAt(a):e.getChildAt(c)),...i.map(a=>e.getChildAt(a))].filter(Boolean);return new St(...ba(s,o))}}T0=Symbol.toStringTag;St[T0]=(t=>(t.schema=null,t.batches=[],t._offsets=new Uint32Array([0]),t._nullCount=-1,t[Symbol.isConcatSpreadable]=!0,t[A0]=!0,t.isValid=Qs(Zl),t.get=Qs(wt.getVisitFn(S.Struct)),t.set=Gg(Dt.getVisitFn(S.Struct)),t.indexOf=zg(eo.getVisitFn(S.Struct)),"Table"))(St.prototype);Object.defineProperty(St,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===St&&St.isTable(e)}});function Dh(t){const e={},n=Object.entries(t);for(const[i,r]of n)e[i]=M0(r);return new St(e)}var C0;const I0=Symbol.for("apache-arrow/RecordBatch");class st{static isRecordBatch(e){return e?.[I0]===!0}constructor(...e){switch(e.length){case 3:case 2:{if([this.schema]=e,!(this.schema instanceof Oe))throw new TypeError("RecordBatch constructor expects a [Schema, Data] pair.");if([,this.data=Pe({nullCount:0,type:new Ct(this.schema.fields),children:this.schema.fields.map(n=>Pe({type:n.type,nullCount:0}))}),this._metadata=new Map]=e,!(this.data instanceof he))throw new TypeError("RecordBatch constructor expects a [Schema, Data] pair.");[this.schema,this.data]=Uh(this.schema,this.data.children,this.data.length);break}case 1:{const[n]=e,{fields:i,children:r,length:s}=Object.keys(n).reduce((c,l,u)=>(c.children[u]=n[l],c.length=Math.max(c.length,n[l].length),c.fields[u]=Le.new({name:l,type:n[l].type,nullable:!0}),c),{length:0,fields:new Array,children:new Array}),o=new Oe(i),a=Pe({type:new Ct(i),length:s,children:r,nullCount:0});[this.schema,this.data]=Uh(o,a.children,s),this._metadata=new Map;break}default:throw new TypeError("RecordBatch constructor expects an Object mapping names to child Data, or a [Schema, Data] pair.")}}get metadata(){return this._metadata}get dictionaries(){return this._dictionaries||(this._dictionaries=E0(this.schema.fields,this.data.children))}get numCols(){return this.schema.fields.length}get numRows(){return this.data.length}get nullCount(){return this.data.nullCount}isValid(e){return this.data.getValid(e)}get(e){return wt.visit(this.data,e)}at(e){return this.get(ql(e,this.numRows))}set(e,n){return Dt.visit(this.data,e,n)}indexOf(e,n){return eo.visit(this.data,e,n)}[Symbol.iterator](){return Jl.visit(new ce([this.data]))}toArray(){return[...this]}concat(...e){return new St(this.schema,[this,...e])}slice(e,n){const[i]=new ce([this.data]).slice(e,n).data;return new st(this.schema,i,this._metadata)}getChild(e){var n;return this.getChildAt((n=this.schema.fields)===null||n===void 0?void 0:n.findIndex(i=>i.name===e))}getChildAt(e){return e>-1&&e<this.schema.fields.length?new ce([this.data.children[e]]):null}setChild(e,n){var i;return this.setChildAt((i=this.schema.fields)===null||i===void 0?void 0:i.findIndex(r=>r.name===e),n)}setChildAt(e,n){let i=this.schema,r=this.data;if(e>-1&&e<this.numCols){n||(n=new ce([Pe({type:new Cr,length:this.numRows})]));const s=i.fields.slice(),o=r.children.slice(),a=s[e].clone({type:n.type});[s[e],o[e]]=[a,n.data[0]],i=new Oe(s,new Map(this.schema.metadata)),r=Pe({type:new Ct(s),length:r.length,children:o})}return new st(i,r,this._metadata)}select(e){const n=this.schema.select(e),i=new Ct(n.fields),r=[];for(const s of e){const o=this.schema.fields.findIndex(a=>a.name===s);~o&&(r[o]=this.data.children[o])}return new st(n,Pe({type:i,length:this.numRows,children:r}),this._metadata)}selectAt(e){const n=this.schema.selectAt(e),i=e.map(s=>this.data.children[s]).filter(Boolean),r=Pe({type:new Ct(n.fields),length:this.numRows,children:i});return new st(n,r,this._metadata)}}C0=Symbol.toStringTag;st[C0]=(t=>(t._nullCount=-1,t[Symbol.isConcatSpreadable]=!0,t[I0]=!0,"RecordBatch"))(st.prototype);Object.defineProperty(st,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===st&&st.isRecordBatch(e)}});function Uh(t,e,n=e.reduce((i,r)=>Math.max(i,r.length),0)){var i;const r=[...t.fields],s=[...e],o=(n+63&-64)>>3;for(const[a,c]of t.fields.entries()){const l=e[a];(!l||l.length!==n)&&(r[a]=c.clone({nullable:!0}),s[a]=(i=l?._changeLengthAndBackfillNullBitmap(n))!==null&&i!==void 0?i:Pe({type:c.type,length:n,nullCount:n,nullBitmap:new Uint8Array(o)}))}return[t.assign(r),Pe({type:new Ct(r),length:n,children:s})]}function E0(t,e,n=new Map){var i,r;if(((i=t?.length)!==null&&i!==void 0?i:0)>0&&t?.length===e?.length)for(let s=-1,o=t.length;++s<o;){const{type:a}=t[s],c=e[s];for(const l of[c,...((r=c?.dictionary)===null||r===void 0?void 0:r.data)||[]])E0(a.children,l?.children,n);if(re.isDictionary(a)){const{id:l}=a;if(!n.has(l))c?.dictionary&&n.set(l,c.dictionary);else if(n.get(l)!==c.dictionary)throw new Error("Cannot create Schema containing two different dictionaries with the same Id")}}return n}const Vh=new WeakMap;function Wr(t,e){let n=Vh.get(t);if(n||(n=new Array(t.length),Vh.set(t,n)),e in n)return n[e];const i=t.geometryColumn??"geometry",r={};for(const o of t.arrow.schema.fields){if(o.name===i)continue;const a=t.arrow.getChild(o.name)?.get(e);if(a!=null)if(o.type instanceof Ct&&o.name==="properties")for(const[c,l]of Object.entries(a))c!=="__proto__"&&l!==null&&l!==""&&(r[c]=l);else o.name!=="__proto__"&&(r[o.name]=a)}const s=Object.keys(r).length>0?r:null;return n[e]=s,s}function XC(t){return typeof t.build=="function"&&typeof t.draw=="function"&&typeof t.pick=="function"&&typeof t.destroy=="function"}function YC(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)&&"value"in t}function ZC(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)&&"field"in t}function JC(t){const n=(t.startsWith("properties.")?t.slice(11):t).split(".");return V(n.every(Boolean),"channel.field must be a non-empty dot-separated path"),n}function QC(t,e){let n=t;for(const i of e){if(typeof n!="object"||n===null||i==="__proto__"||!Object.prototype.hasOwnProperty.call(n,i))return;n=n[i]}return n}function tr(t){if("fallback"in t)return t.fallback;if(t.scale&&"unknown"in t.scale)return t.scale.unknown;V(!1,`Cannot map field "${t.field}"; set fallback or scale.unknown`)}function e2(t,e){if(e)return V(e.length===2&&e.every(r=>typeof r=="number"&&Number.isFinite(r)),"Continuous scale domain must contain two finite numbers"),[e[0],e[1]];let n=1/0,i=-1/0;for(const r of t)typeof r!="number"||!Number.isFinite(r)||(r<n&&(n=r),r>i&&(i=r));return V(Number.isFinite(n),"Numeric scale requires at least one finite value"),[n,i]}function t2(t,e){let n=0,i=t.length;for(;n<i;){const r=n+i>>>1;e>=t[r]?n=r+1:i=r}return n}function va(t,e){return e==="log"?Math.log(t):e==="sqrt"?Math.sign(t)*Math.sqrt(Math.abs(t)):t}function n2(t,e,n){if(typeof t=="number"&&typeof e=="number")return t+(e-t)*n;if((typeof t=="string"&&t.startsWith("#")||Array.isArray(t))&&(typeof e=="string"&&e.startsWith("#")||Array.isArray(e))){const r=Et(t),s=Et(e);return r.map((o,a)=>Math.max(0,Math.min(1,o+(s[a]-o)*n)))}return n<.5?t:e}function i2(t,e){if(V(t.length>0,"scale.range must not be empty"),t.length===1)return t[0];const n=e*(t.length-1),i=Math.max(0,Math.min(t.length-2,Math.floor(n)));return n2(t[i],t[i+1],n-i)}function r2(t,e){const n=e.scale;if(!n||n.type==null||n.type==="identity")return V(!n?.domain&&!n?.range,"Identity scales do not accept domain or range; set scale.type"),t.map(l=>l??tr(e));const i=n.type,r=n.range;if(V(r?.length,`${i} scale requires a non-empty range`),i==="ordinal"){const l=n.domain??[...new Set(t.filter(f=>f!=null))];V(l.every(f=>typeof f=="string"||typeof f=="boolean"||typeof f=="number"&&Number.isFinite(f)),"Ordinal scale domain must contain only strings, finite numbers, or booleans"),V(new Set(l).size===l.length,"Ordinal scale domain must not contain duplicates");const u=new Map(l.map((f,h)=>[f,h]));return t.map(f=>{const h=u.get(f);return h===void 0?tr(e):r[h%r.length]})}if(i==="threshold"){const l=n.domain;V(l?.every(u=>typeof u=="number"&&Number.isFinite(u)),"Threshold scale domain must contain only finite numbers");for(let u=1;u<l.length;u++)V(!(l[u]<=l[u-1]),"Threshold scale domain must be strictly increasing");return V(r.length===l.length+1,"Threshold scale range must have one more entry than its domain"),t.map(u=>typeof u!="number"||!Number.isFinite(u)?tr(e):r[t2(l,u)])}const[s,o]=e2(t,n.domain);V(i!=="log"||!(s<=0||o<=0),"Log scale domain must be greater than 0");const a=va(s,i),c=va(o,i);return t.map(l=>{if(typeof l!="number"||!Number.isFinite(l)||i==="log"&&l<=0)return tr(e);let u=c===a?.5:(va(l,i)-a)/(c-a);if(n.clamp&&(u=Math.max(0,Math.min(1,u))),i==="quantize"){const f=Math.max(0,Math.min(r.length-1,Math.floor(u*r.length)));return r[f]}return i2(r,u)})}function iu(t,e,n){if(e===0)return[];if(typeof n=="function")return Array.from({length:e},(s,o)=>{const a=t(o)??{};return n({properties:a,index:o},o)});const i=YC(n),r=ZC(n);if(V(!(i&&r),"ChannelSpec cannot specify both value and field"),i)return new Array(e).fill(n.value);if(r){const s=JC(n.field),o=Array.from({length:e},(a,c)=>QC(t(c)??{},s));return r2(o,n)}return new Array(e).fill(n)}function zt(t,e){return iu(n=>Wr(t,n),t.length,e)}function mn(t,e,n=1){return ru(i=>Wr(t,i),t.length,e,n)}function ru(t,e,n,i=1){const r=iu(t,e,n),s=new Float32Array(e*4);for(let o=0;o<e;o++){const[a,c,l,u]=Et(r[o]);s[o*4]=a,s[o*4+1]=c,s[o*4+2]=l,s[o*4+3]=u*i}return s}function Xe(t,e){return L0(zt(t,e))}function s2(t,e,n){return L0(iu(t,e,n))}function L0(t){return V(t.every(e=>typeof e=="number"&&Number.isFinite(e)),"Numeric channel must resolve to finite numbers"),Float32Array.from(t)}const Mt=`
uniform mat4 u_view_projection;
uniform float u_center_world_x;
uniform bool u_wrap_longitude;
uniform float u_units_per_meter;
uniform vec2 u_viewport;
uniform float u_dpr;
uniform float u_projection;
uniform float u_mercator_weight;
uniform mat4 u_mercator_matrix;
uniform float u_mercator_units_per_meter;

vec3 globeNormal(vec2 pos) {
  vec2 angle = radians(pos);
  return vec3(cos(angle.y) * cos(angle.x), cos(angle.y) * sin(angle.x), sin(angle.y));
}

vec3 mercatorPosition(vec2 pos, float elevation, float unitsPerMeter) {
  float latitude = clamp(pos.y, -85.05112878, 85.05112878);
  float x = (pos.x / 360.0 + 0.5) * 512.0;
  float y = (0.5 + asinh(tan(radians(latitude))) / 6.283185307179586) * 512.0;
#ifndef PROJECT_UNWRAPPED
  if (u_wrap_longitude) x -= floor((x - u_center_world_x) / 512.0 + 0.5) * 512.0;
#endif
  return vec3(x, y, elevation * unitsPerMeter);
}

vec3 worldPosition(vec2 pos, float elevation) {
  if (u_projection == 1.0) return vec3(pos, elevation * u_units_per_meter);
  if (u_projection == 2.0) return globeNormal(pos) * (1.0 + elevation * u_units_per_meter);
  return mercatorPosition(pos, elevation, u_units_per_meter);
}

vec4 mixProjection(vec4 globe, vec4 mercator) {
  // Keep the globe's back hemisphere clipped while both projections are active.
  vec3 ndc = mix(globe.xyz, mercator.xyz / max(mercator.w, 1e-6), u_mercator_weight);
  if (globe.z > 1.0) ndc.z = globe.z;
  float w = mix(1.0, max(mercator.w, 1e-6), u_mercator_weight);
  return vec4(ndc * w, w);
}

vec4 projectPosition(vec2 pos, float elevation) {
  vec4 clip = u_view_projection * vec4(worldPosition(pos, elevation), 1.0);
  if (u_mercator_weight == 0.0) return clip;
  return mixProjection(clip, u_mercator_matrix * vec4(mercatorPosition(pos, elevation, u_mercator_units_per_meter), 1.0));
}

vec4 projectOffset(vec2 pos, vec3 offset) {
  vec3 world = worldPosition(pos, offset.z);
  vec2 xy = offset.xy * u_units_per_meter;
  if (u_projection == 2.0) {
    float lon = radians(pos.x);
    vec3 east = vec3(-sin(lon), cos(lon), 0.0);
    vec3 north = cross(globeNormal(pos), east);
    world += east * xy.x + north * xy.y;
  } else {
    world.xy += xy;
  }
  vec4 clip = u_view_projection * vec4(world, 1.0);
  if (u_mercator_weight == 0.0) return clip;
  vec3 mercator = mercatorPosition(pos, offset.z, u_mercator_units_per_meter);
  mercator.xy += offset.xy * u_mercator_units_per_meter;
  return mixProjection(clip, u_mercator_matrix * vec4(mercator, 1.0));
}

vec3 projectToScreen(vec2 pos, float elevation) {
  vec4 clip = projectPosition(pos, elevation);
  vec2 ndc = clip.xy / clip.w;
  return vec3(
    (ndc.x + 1.0) * 0.5 * u_viewport.x,
    (1.0 - ndc.y) * 0.5 * u_viewport.y,
    u_projection == 2.0 ? clip.z / clip.w : 0.0
  );
}

vec3 projectToScreen(vec2 pos) {
  return projectToScreen(pos, 0.0);
}

// screen.xy 是 y 向下的画布像素，screen.z 保留地球背面裁剪深度。
vec4 screenToNdc(vec3 screen) {
  return vec4(
    screen.x / u_viewport.x * 2.0 - 1.0,
    1.0 - screen.y / u_viewport.y * 2.0,
    screen.z, 1.0
  );
}
`;function gt(t){const e=t,n=e instanceof Ft?e:void 0,i=n?.mercator;return{u_mercator_weight:n?.mercatorWeight??0,...i&&{u_mercator_matrix:i.viewProjectionMatrix,u_mercator_units_per_meter:i.unitsPerMeter},u_view_projection:e.viewProjectionMatrix,u_center_world_x:(i??e).centerWorld[0],u_wrap_longitude:(i??e).wrapLongitude!==!1,u_units_per_meter:e.unitsPerMeter,u_viewport:[e.width,e.height],u_dpr:e.dpr,u_projection:e.projection==="globe"?2:e.projection==="cartesian"?1:0}}function su(t){const e=t;return e?[e.get(0),e.get(1)]:null}function o2(t){const e=t;if(!e)return null;const n=e.get(0),i=e.get(1),r=e.length>2?e.get(2):null;return typeof r=="number"?[n,i,r]:[n,i]}function R0(t,e){const n=[];for(let i=0;i<t.length;i++){const r=e(t.get(i));r&&n.push(r)}return n}function ou(t,e){const n=[];for(let i=0;i<t.length;i++){const r=t.get(i);r&&n.push(R0(r,e))}return n}function P0(t){return B0(t,su)}function N0(t){return B0(t,o2)}function B0(t,e){if(t.length===0)return[];const n=t.arrow.getChild(t.geometryColumn??"geometry");V(n,"Layer data requires a geometry column");const i=n.type.children[0].type;V(i instanceof cn||i instanceof Ht,"Expected LineString or MultiLineString geometry");const r=[];for(let s=0;s<t.length;s++){const o=n.get(s);o?r.push(i instanceof cn?[R0(o,e)]:ou(o,e)):r.push([])}return r}function a2(t){const e=[];for(let n=0;n<t.length;n++){const i=t.get(n);i&&e.push(ou(i,su))}return e}function O0(t){if(t.length===0)return[];const e=t.arrow.getChild(t.geometryColumn??"geometry");V(e,"Layer data requires a geometry column");const n=e.type.children[0].type;V(n instanceof Ht,"Expected Polygon or MultiPolygon geometry");const i=n.children[0].type instanceof cn,r=[];for(let s=0;s<t.length;s++){const o=e.get(s);o?r.push(i?[ou(o,su)]:a2(o)):r.push([])}return r}function On(t){if(t.length===0)return new Float32Array(0);const e=t.arrow.getChild(t.geometryColumn??"geometry");V(e?.type instanceof cn&&(e.type.listSize===2||e.type.listSize===3),"Expected Point geometry");const n=new Float32Array(t.length*2),{listSize:i}=e.type,r=e.getChildAt(0);for(let s=0;s<t.length;s++)n[s*2]=r.get(s*i),n[s*2+1]=r.get(s*i+1);return n}function c2(t){const e=t.arrow.getChild(t.geometryColumn??"geometry");if(!(e?.type instanceof cn)||e.type.listSize!==3)return;const n=e.getChildAt(0);return Float32Array.from({length:t.length},(i,r)=>n.get(r*3+2)??0)}var qe={};qe.Constants={};qe.Math={};qe.Accumulator={};(function(t){t.WGS84={a:6378137,f:1/298.257223563},t.version={major:2,minor:2,patch:0},t.version_string="2.2.0"})(qe.Constants);(function(t){t.digits=53,t.epsilon=Math.pow(.5,t.digits-1),t.degree=Math.PI/180,t.sq=function(e){return e*e},t.hypot=function(e,n){return Math.sqrt(e*e+n*n)},t.cbrt=Math.cbrt||function(e){var n=Math.pow(Math.abs(e),.3333333333333333);return e>0?n:e<0?-n:e},t.log1p=Math.log1p||function(e){var n=1+e,i=n-1;return i===0?e:e*Math.log(n)/i},t.atanh=Math.atanh||function(e){var n=Math.abs(e);return n=t.log1p(2*n/(1-n))/2,e>0?n:e<0?-n:e},t.copysign=function(e,n){return Math.abs(e)*(n<0||n===0&&1/n<0?-1:1)},t.sum=function(e,n){var i=e+n,r=i-n,s=i-r,o;return r-=e,s-=n,o=i&&0-(r+s),{s:i,t:o}},t.polyval=function(e,n,i,r){for(var s=e<0?0:n[i++];--e>=0;)s=s*r+n[i++];return s},t.AngRound=function(e){var n=.0625,i=Math.abs(e);return i=i<n?n-(n-i):i,t.copysign(i,e)},t.remainder=function(e,n){return e%=n,e<-n/2?e+n:e<n/2?e:e-n},t.AngNormalize=function(e){var n=t.remainder(e,360);return Math.abs(n)===180?t.copysign(180,e):n},t.LatFix=function(e){return Math.abs(e)>90?NaN:e},t.AngDiff=function(e,n){var i=t.sum(t.remainder(-e,360),t.remainder(n,360)),r,s;return i=t.sum(t.remainder(i.s,360),i.t),r=i.s,s=i.t,(r===0||Math.abs(r)===180)&&(r=t.copysign(r,s===0?n-e:-s)),{d:r,e:s}},t.sincosd=function(e){var n,i,r,s,o,a,c;switch(n=e%360,r=Math.round(n/90),n-=90*r,i=n*this.degree,s=Math.sin(i),o=Math.cos(i),Math.abs(n)===45?(o=Math.sqrt(.5),s=t.copysign(o,i)):Math.abs(n)===30&&(o=Math.sqrt(.75),s=t.copysign(.5,i)),r&3){case 0:a=s,c=o;break;case 1:a=o,c=-s;break;case 2:a=-s,c=-o;break;default:a=-o,c=s;break}return c+=0,a===0&&(a=t.copysign(a,e)),{s:a,c}},t.sincosde=function(e,n){var i,r,s,o,a,c,l;switch(i=e%360,s=Math.round(i/90),i=t.AngRound(i-90*s+n),r=i*this.degree,o=Math.sin(r),a=Math.cos(r),Math.abs(i)===45?(a=Math.sqrt(.5),o=t.copysign(a,r)):Math.abs(i)===30&&(a=Math.sqrt(.75),o=t.copysign(.5,r)),s&3){case 0:c=o,l=a;break;case 1:c=a,l=-o;break;case 2:c=-o,l=-a;break;default:c=-a,l=o;break}return l+=0,c===0&&(c=t.copysign(c,e+n)),{s:c,c:l}},t.atan2d=function(e,n){var i=0,r;switch(Math.abs(e)>Math.abs(n)&&([e,n]=[n,e],i=2),t.copysign(1,n)<0&&(n=-n,++i),r=Math.atan2(e,n)/this.degree,i){case 1:r=t.copysign(180,e)-r;break;case 2:r=90-r;break;case 3:r=-90+r;break}return r}})(qe.Math);(function(t,e){t.Accumulator=function(n){this.Set(n)},t.Accumulator.prototype.Set=function(n){n||(n=0),n.constructor===t.Accumulator?(this._s=n._s,this._t=n._t):(this._s=n,this._t=0)},t.Accumulator.prototype.Add=function(n){var i=e.sum(n,this._t),r=e.sum(i.s,this._s);i=i.t,this._s=r.s,this._t=r.t,this._s===0?this._s=i:this._t+=i},t.Accumulator.prototype.Sum=function(n){var i;return n?(i=new t.Accumulator(this),i.Add(n),i._s):this._s},t.Accumulator.prototype.Negate=function(){this._s*=-1,this._t*=-1},t.Accumulator.prototype.Remainder=function(n){this._s=e.remainder(this._s,n),this.Add(0)}})(qe.Accumulator,qe.Math);qe.Geodesic={};qe.GeodesicLine={};qe.PolygonArea={};(function(t,e,n,i,r){var s=6,o=s,a=s,c=s,l=c,u,f,h=20,d=h+i.digits+10,p=i.epsilon,m=200*p,g=Math.sqrt(p),b=p,v=1e3*g,y=0,_=31,x=32640,w,T,C,L,P,N,O,B,G;t.tiny_=Math.sqrt(Number.MIN_VALUE/Number.EPSILON),t.nC1_=s,t.nC1p_=s,t.nC2_=s,t.nC3_=s,t.nC4_=s,u=t.nC3_*(t.nC3_-1)/2,f=t.nC4_*(t.nC4_+1)/2,t.CAP_C1=1,t.CAP_C1p=2,t.CAP_C2=4,t.CAP_C3=8,t.CAP_C4=16,t.NONE=0,t.ARC=64,t.LATITUDE=128|y,t.LONGITUDE=256|t.CAP_C3,t.AZIMUTH=512|y,t.DISTANCE=1024|t.CAP_C1,t.STANDARD=t.LATITUDE|t.LONGITUDE|t.AZIMUTH|t.DISTANCE,t.DISTANCE_IN=2048|t.CAP_C1|t.CAP_C1p,t.REDUCEDLENGTH=4096|t.CAP_C1|t.CAP_C2,t.GEODESICSCALE=8192|t.CAP_C1|t.CAP_C2,t.AREA=16384|t.CAP_C4,t.ALL=x|_,t.LONG_UNROLL=32768,t.OUT_MASK=x|t.LONG_UNROLL,t.SinCosSeries=function(A,E,R,F,M){if(M!==void 0){var I=M/2,k=Math.sin(I),j=Math.cos(I);return-2*t.SinCosSeries(!1,R*j-E*k,E*j+R*k,F.map(function(J,U){return(U%2?-J:J)*Math.sin((2*U+1)*I)}))}var ge=F.length,Z=ge-(A?1:0),oe=2*(R-E)*(R+E),z=Z&1?F[--ge]:0,W=0;for(Z=Math.floor(Z/2);Z--;)W=oe*z-W+F[--ge],z=oe*W-z+F[--ge];return A?2*E*R*z:R*(z-W)},w=function(A,E){var R,F=i.sq(A),M=i.sq(E),I=(F+M-1)/6,k,j,ge,Z,oe,z,W,J,U,ae,le;return M===0&&I<=0?R=0:(k=F*M/4,j=i.sq(I),ge=I*j,Z=k*(k+2*ge),oe=I,Z>=0?(z=k+ge,z+=z<0?-Math.sqrt(Z):Math.sqrt(Z),W=i.cbrt(z),oe+=W+(W!==0?j/W:0)):(J=Math.atan2(Math.sqrt(-Z),-(k+ge)),oe+=2*I*Math.cos(J/3)),U=Math.sqrt(i.sq(oe)+M),ae=oe<0?M/(U-oe):oe+U,le=(ae-M)/(2*U),R=ae/(Math.sqrt(ae+i.sq(le))+le)),R},T=[1,4,64,0,256],t.A1m1f=function(A){var E=Math.floor(o/2),R=i.polyval(E,T,0,i.sq(A))/T[E+1];return(R+A)/(1-A)},C=[-1,6,-16,32,-9,64,-128,2048,9,-16,768,3,-5,512,-7,1280,-7,2048],t.C1f=function(A,E){var R=i.sq(A),F=A,M=0,I,k;for(I=1;I<=t.nC1_;++I)k=Math.floor((t.nC1_-I)/2),E[I]=F*i.polyval(k,C,M,R)/C[M+k+1],M+=k+2,F*=A},L=[205,-432,768,1536,4005,-4736,3840,12288,-225,116,384,-7173,2695,7680,3467,7680,38081,61440],t.C1pf=function(A,E){var R=i.sq(A),F=A,M=0,I,k;for(I=1;I<=t.nC1p_;++I)k=Math.floor((t.nC1p_-I)/2),E[I]=F*i.polyval(k,L,M,R)/L[M+k+1],M+=k+2,F*=A},P=[-11,-28,-192,0,256],t.A2m1f=function(A){var E=Math.floor(a/2),R=i.polyval(E,P,0,i.sq(A))/P[E+1];return(R-A)/(1+A)},N=[1,2,16,32,35,64,384,2048,15,80,768,7,35,512,63,1280,77,2048],t.C2f=function(A,E){var R=i.sq(A),F=A,M=0,I,k;for(I=1;I<=t.nC2_;++I)k=Math.floor((t.nC2_-I)/2),E[I]=F*i.polyval(k,N,M,R)/N[M+k+1],M+=k+2,F*=A},t.Geodesic=function(A,E){if(this.a=A,this.f=E,this._f1=1-this.f,this._e2=this.f*(2-this.f),this._ep2=this._e2/i.sq(this._f1),this._n=this.f/(2-this.f),this._b=this.a*this._f1,this._c2=(i.sq(this.a)+i.sq(this._b)*(this._e2===0?1:(this._e2>0?i.atanh(Math.sqrt(this._e2)):Math.atan(Math.sqrt(-this._e2)))/Math.sqrt(Math.abs(this._e2))))/2,this._etol2=.1*g/Math.sqrt(Math.max(.001,Math.abs(this.f))*Math.min(1,1-this.f/2)/2),!(isFinite(this.a)&&this.a>0))throw new Error("Equatorial radius is not positive");if(!(isFinite(this._b)&&this._b>0))throw new Error("Polar semi-axis is not positive");this._A3x=new Array(l),this._C3x=new Array(u),this._C4x=new Array(f),this.A3coeff(),this.C3coeff(),this.C4coeff()},O=[-3,128,-2,-3,64,-1,-3,-1,16,3,-1,-2,8,1,-1,2,1,1],t.Geodesic.prototype.A3coeff=function(){var A=0,E=0,R,F;for(R=c-1;R>=0;--R)F=Math.min(c-R-1,R),this._A3x[E++]=i.polyval(F,O,A,this._n)/O[A+F+1],A+=F+2},B=[3,128,2,5,128,-1,3,3,64,-1,0,1,8,-1,1,4,5,256,1,3,128,-3,-2,3,64,1,-3,2,32,7,512,-10,9,384,5,-9,5,192,7,512,-14,7,512,21,2560],t.Geodesic.prototype.C3coeff=function(){var A=0,E=0,R,F,M;for(R=1;R<t.nC3_;++R)for(F=t.nC3_-1;F>=R;--F)M=Math.min(t.nC3_-F-1,F),this._C3x[E++]=i.polyval(M,B,A,this._n)/B[A+M+1],A+=M+2},G=[97,15015,1088,156,45045,-224,-4784,1573,45045,-10656,14144,-4576,-858,45045,64,624,-4576,6864,-3003,15015,100,208,572,3432,-12012,30030,45045,1,9009,-2944,468,135135,5792,1040,-1287,135135,5952,-11648,9152,-2574,135135,-64,-624,4576,-6864,3003,135135,8,10725,1856,-936,225225,-8448,4992,-1144,225225,-1440,4160,-4576,1716,225225,-136,63063,1024,-208,105105,3584,-3328,1144,315315,-128,135135,-2560,832,405405,128,99099],t.Geodesic.prototype.C4coeff=function(){var A=0,E=0,R,F,M;for(R=0;R<t.nC4_;++R)for(F=t.nC4_-1;F>=R;--F)M=t.nC4_-F-1,this._C4x[E++]=i.polyval(M,G,A,this._n)/G[A+M+1],A+=M+2},t.Geodesic.prototype.A3f=function(A){return i.polyval(l-1,this._A3x,0,A)},t.Geodesic.prototype.C3f=function(A,E){var R=1,F=0,M,I;for(M=1;M<t.nC3_;++M)I=t.nC3_-M-1,R*=A,E[M]=R*i.polyval(I,this._C3x,F,A),F+=I+1},t.Geodesic.prototype.C4f=function(A,E){var R=1,F=0,M,I;for(M=0;M<t.nC4_;++M)I=t.nC4_-M-1,E[M]=R*i.polyval(I,this._C4x,F,A),F+=I+1,R*=A},t.Geodesic.prototype.Lengths=function(A,E,R,F,M,I,k,j,ge,Z,oe,z,W){oe&=t.OUT_MASK;var J={},U=0,ae=0,le=0,pe=0,we,Te,Re,ze,Je;if(oe&(t.DISTANCE|t.REDUCEDLENGTH|t.GEODESICSCALE)&&(le=t.A1m1f(A),t.C1f(A,z),oe&(t.REDUCEDLENGTH|t.GEODESICSCALE)&&(pe=t.A2m1f(A),t.C2f(A,W),U=le-pe,pe=1+pe),le=1+le),oe&t.DISTANCE)we=t.SinCosSeries(!0,I,k,z)-t.SinCosSeries(!0,R,F,z),J.s12b=le*(E+we),oe&(t.REDUCEDLENGTH|t.GEODESICSCALE)&&(Te=t.SinCosSeries(!0,I,k,W)-t.SinCosSeries(!0,R,F,W),ae=U*E+(le*we-pe*Te));else if(oe&(t.REDUCEDLENGTH|t.GEODESICSCALE)){for(Re=1;Re<=t.nC2_;++Re)W[Re]=le*z[Re]-pe*W[Re];ae=U*E+(t.SinCosSeries(!0,I,k,W)-t.SinCosSeries(!0,R,F,W))}return oe&t.REDUCEDLENGTH?(J.m0=U,J.m12b=j*(F*I)-M*(R*k)-F*k*ae):J.m12b=NaN,oe&t.GEODESICSCALE&&(ze=F*k+R*I,Je=this._ep2*(ge-Z)*(ge+Z)/(M+j),J.M12=ze+(Je*I-k*ae)*R/M,J.M21=ze-(Je*R-F*ae)*I/j),J},t.Geodesic.prototype.InverseStart=function(A,E,R,F,M,I,k,j,ge,Z,oe){var z={},W=F*E-M*A,J=M*E+F*A,U,ae,le,pe,we,Te,Re,ze,Je,ye,me,be,Fe,Qe,xn,Sn,$i,Wt,Me,lt,it,yt,Tt;return z.sig12=-1,U=F*E,U+=M*A,ae=J>=0&&W<.5&&M*k<.5,ae?(pe=i.sq(A+F),pe/=pe+i.sq(E+M),z.dnm=Math.sqrt(1+this._ep2*pe),le=k/(this._f1*z.dnm),we=Math.sin(le),Te=Math.cos(le)):(we=j,Te=ge),z.salp1=M*we,z.calp1=Te>=0?W+M*A*i.sq(we)/(1+Te):U-M*A*i.sq(we)/(1-Te),ze=i.hypot(z.salp1,z.calp1),Je=A*F+E*M*Te,ae&&ze<this._etol2?(z.salp2=E*we,z.calp2=W-E*F*(Te>=0?i.sq(we)/(1+Te):1-Te),Re=i.hypot(z.salp2,z.calp2),z.salp2/=Re,z.calp2/=Re,z.sig12=Math.atan2(ze,Je)):Math.abs(this._n)>.1||Je>=0||ze>=6*Math.abs(this._n)*Math.PI*i.sq(E)||(Tt=Math.atan2(-j,-ge),this.f>=0?(Qe=i.sq(A)*this._ep2,xn=Qe/(2*(1+Math.sqrt(1+Qe))+Qe),be=this.f*E*this.A3f(xn)*Math.PI,Fe=be*E,ye=Tt/be,me=U/Fe):(Sn=M*E-F*A,$i=Math.atan2(U,Sn),lt=this.Lengths(this._n,Math.PI+$i,A,-E,R,F,M,I,E,M,t.REDUCEDLENGTH,Z,oe),Wt=lt.m12b,Me=lt.m0,ye=-1+Wt/(E*M*Me*Math.PI),Fe=ye<-.01?U/ye:-this.f*i.sq(E)*Math.PI,be=Fe/E,me=k/be),me>-m&&ye>-1-v?this.f>=0?(z.salp1=Math.min(1,-ye),z.calp1=-Math.sqrt(1-i.sq(z.salp1))):(z.calp1=Math.max(ye>-m?0:-1,ye),z.salp1=Math.sqrt(1-i.sq(z.calp1))):(it=w(ye,me),yt=be*(this.f>=0?-ye*it/(1+it):-me*(1+it)/it),we=Math.sin(yt),Te=-Math.cos(yt),z.salp1=M*we,z.calp1=U-M*A*i.sq(we)/(1-Te))),z.salp1<=0?(z.salp1=1,z.calp1=0):(Re=i.hypot(z.salp1,z.calp1),z.salp1/=Re,z.calp1/=Re),z},t.Geodesic.prototype.Lambda12=function(A,E,R,F,M,I,k,j,ge,Z,oe,z,W,J){var U={},ae,le,pe,we,Te,Re,ze,Je,ye,me,be,Fe,Qe;return A===0&&j===0&&(j=-t.tiny_),le=k*E,pe=i.hypot(j,k*A),U.ssig1=A,we=le*A,U.csig1=Te=j*E,ae=i.hypot(U.ssig1,U.csig1),U.ssig1/=ae,U.csig1/=ae,U.salp2=M!==E?le/M:k,U.calp2=M!==E||Math.abs(F)!==-A?Math.sqrt(i.sq(j*E)+(E<-A?(M-E)*(E+M):(A-F)*(A+F)))/M:Math.abs(j),U.ssig2=F,Re=le*F,U.csig2=ze=U.calp2*M,ae=i.hypot(U.ssig2,U.csig2),U.ssig2/=ae,U.csig2/=ae,U.sig12=Math.atan2(Math.max(0,U.csig1*U.ssig2-U.ssig1*U.csig2),U.csig1*U.csig2+U.ssig1*U.ssig2),Je=Math.max(0,Te*Re-we*ze),ye=Te*ze+we*Re,be=Math.atan2(Je*Z-ye*ge,ye*Z+Je*ge),Fe=i.sq(pe)*this._ep2,U.eps=Fe/(2*(1+Math.sqrt(1+Fe))+Fe),this.C3f(U.eps,J),me=t.SinCosSeries(!0,U.ssig2,U.csig2,J)-t.SinCosSeries(!0,U.ssig1,U.csig1,J),U.domg12=-this.f*this.A3f(U.eps)*le*(U.sig12+me),U.lam12=be+U.domg12,oe&&(U.calp2===0?U.dlam12=-2*this._f1*R/A:(Qe=this.Lengths(U.eps,U.sig12,U.ssig1,U.csig1,R,U.ssig2,U.csig2,I,E,M,t.REDUCEDLENGTH,z,W),U.dlam12=Qe.m12b,U.dlam12*=this._f1/(U.calp2*M))),U},t.Geodesic.prototype.Inverse=function(A,E,R,F,M){var I,k;return M||(M=t.STANDARD),M===t.LONG_UNROLL&&(M|=t.STANDARD),M&=t.OUT_MASK,I=this.InverseInt(A,E,R,F,M),k=I.vals,M&t.AZIMUTH&&(k.azi1=i.atan2d(I.salp1,I.calp1),k.azi2=i.atan2d(I.salp2,I.calp2)),k},t.Geodesic.prototype.InverseInt=function(A,E,R,F,M){var I={},k,j,ge,Z,oe,z,W,J,U,ae,le,pe,we,Te,Re,ze,Je,ye,me,be,Fe,Qe,xn,Sn,$i,Wt,Me,lt,it,yt,Tt,Kr,qr,Qn,Fn,Gi,zi,Hi,ji,Xr,Po,ei,No,Yr,Bo,Oo,Fo,xu,Do,Zr,Uo,Jr,Su,Wi,wu,Mu,Ki,Qr,qi,Vo,ko,es,ts,$o,Go;if(I.lat1=A=i.LatFix(A),I.lat2=R=i.LatFix(R),A=i.AngRound(A),R=i.AngRound(R),k=i.AngDiff(E,F),j=k.e,k=k.d,M&t.LONG_UNROLL?(I.lon1=E,I.lon2=E+k+j):(I.lon1=i.AngNormalize(E),I.lon2=i.AngNormalize(F)),ge=i.copysign(1,k),k*=ge,j*=ge,Re=k*i.degree,Z=i.sincosde(k,j),ze=Z.s,Je=Z.c,j=180-k-j,oe=Math.abs(A)<Math.abs(R)||isNaN(R)?-1:1,oe<0&&(ge*=-1,[R,A]=[A,R]),z=i.copysign(1,-A),A*=z,R*=z,Z=i.sincosd(A),W=this._f1*Z.s,J=Z.c,Z=i.hypot(W,J),W/=Z,J/=Z,J=Math.max(t.tiny_,J),Z=i.sincosd(R),U=this._f1*Z.s,ae=Z.c,Z=i.hypot(U,ae),U/=Z,ae/=Z,ae=Math.max(t.tiny_,ae),J<-W?ae===J&&(U=i.copysign(W,U)):Math.abs(U)===-W&&(ae=J),we=Math.sqrt(1+this._ep2*i.sq(W)),Te=Math.sqrt(1+this._ep2*i.sq(U)),xn=new Array(t.nC1_+1),Sn=new Array(t.nC2_+1),$i=new Array(t.nC3_),Wt=A===-90||ze===0,Wt&&(me=Je,be=ze,Fe=1,Qe=0,lt=W,it=me*J,yt=U,Tt=Fe*ae,ye=Math.atan2(Math.max(0,it*yt-lt*Tt),it*Tt+lt*yt),Me=this.Lengths(this._n,ye,lt,it,we,yt,Tt,Te,J,ae,M|t.DISTANCE|t.REDUCEDLENGTH,xn,Sn),le=Me.s12b,pe=Me.m12b,M&t.GEODESICSCALE&&(I.M12=Me.M12,I.M21=Me.M21),ye<g||pe>=0?((ye<3*t.tiny_||ye<p&&(le<0||pe<0))&&(ye=pe=le=0),pe*=this._b,le*=this._b,I.a12=ye/i.degree):Wt=!1),Ki=2,!Wt&&W===0&&(this.f<=0||j>=this.f*180))me=Fe=0,be=Qe=1,le=this.a*Re,ye=qr=Re/this._f1,pe=this._b*Math.sin(ye),M&t.GEODESICSCALE&&(I.M12=I.M21=Math.cos(ye)),I.a12=k/this._f1;else if(!Wt)if(Me=this.InverseStart(W,J,we,U,ae,Te,Re,ze,Je,xn,Sn),ye=Me.sig12,be=Me.salp1,me=Me.calp1,ye>=0)Qe=Me.salp2,Fe=Me.calp2,Qn=Me.dnm,le=ye*this._b*Qn,pe=i.sq(Qn)*this._b*Math.sin(ye/Qn),M&t.GEODESICSCALE&&(I.M12=I.M21=Math.cos(ye/Qn)),I.a12=ye/i.degree,qr=Re/(this._f1*Qn);else{for(Fn=0,Gi=t.tiny_,zi=1,Hi=t.tiny_,ji=-1,Xr=!1,Po=!1;Me=this.Lambda12(W,J,we,U,ae,Te,be,me,ze,Je,Fn<h,xn,Sn,$i),ei=Me.lam12,Qe=Me.salp2,Fe=Me.calp2,ye=Me.sig12,lt=Me.ssig1,it=Me.csig1,yt=Me.ssig2,Tt=Me.csig2,Kr=Me.eps,qi=Me.domg12,No=Me.dlam12,!(Po||!(Math.abs(ei)>=(Xr?8:1)*p)||Fn==d);++Fn){if(ei>0&&(Fn<h||me/be>ji/Hi)?(Hi=be,ji=me):ei<0&&(Fn<h||me/be<zi/Gi)&&(Gi=be,zi=me),Fn<h&&No>0&&(Yr=-ei/No,Math.abs(Yr)<Math.PI&&(Bo=Math.sin(Yr),Oo=Math.cos(Yr),Fo=be*Oo+me*Bo,Fo>0))){me=me*Oo-be*Bo,be=Fo,Z=i.hypot(be,me),be/=Z,me/=Z,Xr=Math.abs(ei)<=16*p;continue}be=(Gi+Hi)/2,me=(zi+ji)/2,Z=i.hypot(be,me),be/=Z,me/=Z,Xr=!1,Po=Math.abs(Gi-be)+(zi-me)<b||Math.abs(be-Hi)+(me-ji)<b}xu=M|(M&(t.REDUCEDLENGTH|t.GEODESICSCALE)?t.DISTANCE:t.NONE),Me=this.Lengths(Kr,ye,lt,it,we,yt,Tt,Te,J,ae,xu,xn,Sn),le=Me.s12b,pe=Me.m12b,M&t.GEODESICSCALE&&(I.M12=Me.M12,I.M21=Me.M21),pe*=this._b,le*=this._b,I.a12=ye/i.degree,M&t.AREA&&($o=Math.sin(qi),Go=Math.cos(qi),Ki=ze*Go-Je*$o,Qr=Je*Go+ze*$o)}return M&t.DISTANCE&&(I.s12=0+le),M&t.REDUCEDLENGTH&&(I.m12=0+pe),M&t.AREA&&(Do=be*J,Zr=i.hypot(me,be*W),Zr!==0&&Do!==0?(lt=W,it=me*J,yt=U,Tt=Fe*ae,Jr=i.sq(Zr)*this._ep2,Kr=Jr/(2*(1+Math.sqrt(1+Jr))+Jr),Su=i.sq(this.a)*Zr*Do*this._e2,Z=i.hypot(lt,it),lt/=Z,it/=Z,Z=i.hypot(yt,Tt),yt/=Z,Tt/=Z,Wi=new Array(t.nC4_),this.C4f(Kr,Wi),wu=t.SinCosSeries(!1,lt,it,Wi),Mu=t.SinCosSeries(!1,yt,Tt,Wi),I.S12=Su*(ye<.01?t.SinCosSeries(!1,lt,it,Wi,ye):Mu-wu)):I.S12=0,!Wt&&Ki==2&&(Ki=Math.sin(qr),Qr=Math.cos(qr)),!Wt&&Qr>-.7071&&U-W<1.75?(qi=1+Qr,Vo=1+J,ko=1+ae,Uo=2*Math.atan2(Ki*(W*ko+U*Vo),qi*(W*U+Vo*ko))):(es=Qe*me-Fe*be,ts=Fe*me+Qe*be,es===0&&ts<0&&(es=t.tiny_*me,ts=-1),Uo=Math.atan2(es,ts)),I.S12+=this._c2*Uo,I.S12*=oe*ge*z,I.S12+=0),oe<0&&([Qe,be]=[be,Qe],[Fe,me]=[me,Fe],M&t.GEODESICSCALE&&([I.M21,I.M12]=[I.M12,I.M21])),be*=oe*ge,me*=oe*z,Qe*=oe*ge,Fe*=oe*z,{vals:I,salp1:be,calp1:me,salp2:Qe,calp2:Fe}},t.Geodesic.prototype.GenDirect=function(A,E,R,F,M,I){var k;return I?I===t.LONG_UNROLL&&(I|=t.STANDARD):I=t.STANDARD,F||(I|=t.DISTANCE_IN),k=new e.GeodesicLine(this,A,E,R,I),k.GenPosition(F,M,I)},t.Geodesic.prototype.Direct=function(A,E,R,F,M){return this.GenDirect(A,E,R,!1,F,M)},t.Geodesic.prototype.ArcDirect=function(A,E,R,F,M){return this.GenDirect(A,E,R,!0,F,M)},t.Geodesic.prototype.Line=function(A,E,R,F){return new e.GeodesicLine(this,A,E,R,F)},t.Geodesic.prototype.DirectLine=function(A,E,R,F,M){return this.GenDirectLine(A,E,R,!1,F,M)},t.Geodesic.prototype.ArcDirectLine=function(A,E,R,F,M){return this.GenDirectLine(A,E,R,!0,F,M)},t.Geodesic.prototype.GenDirectLine=function(A,E,R,F,M,I){var k;return I||(I=t.STANDARD|t.DISTANCE_IN),F||(I|=t.DISTANCE_IN),k=new e.GeodesicLine(this,A,E,R,I),k.GenSetDistance(F,M),k},t.Geodesic.prototype.InverseLine=function(A,E,R,F,M){var I,k,j;return M||(M=t.STANDARD|t.DISTANCE_IN),I=this.InverseInt(A,E,R,F,t.ARC),j=i.atan2d(I.salp1,I.calp1),M&(t.OUT_MASK&t.DISTANCE_IN)&&(M|=t.DISTANCE),k=new e.GeodesicLine(this,A,E,j,M,I.salp1,I.calp1),k.SetArc(I.vals.a12),k},t.Geodesic.prototype.Polygon=function(A){return new n.PolygonArea(this,A)},t.WGS84=new t.Geodesic(r.WGS84.a,r.WGS84.f)})(qe.Geodesic,qe.GeodesicLine,qe.PolygonArea,qe.Math,qe.Constants);(function(t,e,n){e.GeodesicLine=function(i,r,s,o,a,c,l){var u,f,h,d,p,m;a||(a=t.STANDARD|t.DISTANCE_IN),this.a=i.a,this.f=i.f,this._b=i._b,this._c2=i._c2,this._f1=i._f1,this.caps=a|t.LATITUDE|t.AZIMUTH|t.LONG_UNROLL,this.lat1=n.LatFix(r),this.lon1=s,typeof c>"u"||typeof l>"u"?(this.azi1=n.AngNormalize(o),u=n.sincosd(n.AngRound(this.azi1)),this.salp1=u.s,this.calp1=u.c):(this.azi1=o,this.salp1=c,this.calp1=l),u=n.sincosd(n.AngRound(this.lat1)),h=this._f1*u.s,f=u.c,u=n.hypot(h,f),h/=u,f/=u,f=Math.max(t.tiny_,f),this._dn1=Math.sqrt(1+i._ep2*n.sq(h)),this._salp0=this.salp1*f,this._calp0=n.hypot(this.calp1,this.salp1*h),this._ssig1=h,this._somg1=this._salp0*h,this._csig1=this._comg1=h!==0||this.calp1!==0?f*this.calp1:1,u=n.hypot(this._ssig1,this._csig1),this._ssig1/=u,this._csig1/=u,this._k2=n.sq(this._calp0)*i._ep2,d=this._k2/(2*(1+Math.sqrt(1+this._k2))+this._k2),this.caps&t.CAP_C1&&(this._A1m1=t.A1m1f(d),this._C1a=new Array(t.nC1_+1),t.C1f(d,this._C1a),this._B11=t.SinCosSeries(!0,this._ssig1,this._csig1,this._C1a),p=Math.sin(this._B11),m=Math.cos(this._B11),this._stau1=this._ssig1*m+this._csig1*p,this._ctau1=this._csig1*m-this._ssig1*p),this.caps&t.CAP_C1p&&(this._C1pa=new Array(t.nC1p_+1),t.C1pf(d,this._C1pa)),this.caps&t.CAP_C2&&(this._A2m1=t.A2m1f(d),this._C2a=new Array(t.nC2_+1),t.C2f(d,this._C2a),this._B21=t.SinCosSeries(!0,this._ssig1,this._csig1,this._C2a)),this.caps&t.CAP_C3&&(this._C3a=new Array(t.nC3_),i.C3f(d,this._C3a),this._A3c=-this.f*this._salp0*i.A3f(d),this._B31=t.SinCosSeries(!0,this._ssig1,this._csig1,this._C3a)),this.caps&t.CAP_C4&&(this._C4a=new Array(t.nC4_),i.C4f(d,this._C4a),this._A4=n.sq(this.a)*this._calp0*this._salp0*i._e2,this._B41=t.SinCosSeries(!1,this._ssig1,this._csig1,this._C4a)),this.a13=this.s13=NaN},e.GeodesicLine.prototype.GenPosition=function(i,r,s,o={}){var a,c,l,u,f,h,d,p,m,g,b,v,y,_,x,w,T,C,L,P,N,O,B,G,A,E,R,F,M;return s?s===t.LONG_UNROLL&&(s|=t.STANDARD):s=t.STANDARD,s&=this.caps&t.OUT_MASK,o.lat1=this.lat1,o.azi1=this.azi1,o.lon1=s&t.LONG_UNROLL?this.lon1:n.AngNormalize(this.lon1),i?o.a12=r:o.s12=r,i||this.caps&t.DISTANCE_IN&t.OUT_MASK?(u=0,f=0,i?(a=r*n.degree,E=n.sincosd(r),c=E.s,l=E.c):(p=r/(this._b*(1+this._A1m1)),m=Math.sin(p),g=Math.cos(p),u=-t.SinCosSeries(!0,this._stau1*g+this._ctau1*m,this._ctau1*g-this._stau1*m,this._C1pa),a=p-(u-this._B11),c=Math.sin(a),l=Math.cos(a),Math.abs(this.f)>.01&&(h=this._ssig1*l+this._csig1*c,d=this._csig1*l-this._ssig1*c,u=t.SinCosSeries(!0,h,d,this._C1a),b=(1+this._A1m1)*(a+(u-this._B11))-r/this._b,a=a-b/Math.sqrt(1+this._k2*n.sq(h)),c=Math.sin(a),l=Math.cos(a))),h=this._ssig1*l+this._csig1*c,d=this._csig1*l-this._ssig1*c,O=Math.sqrt(1+this._k2*n.sq(h)),s&(t.DISTANCE|t.REDUCEDLENGTH|t.GEODESICSCALE)&&((i||Math.abs(this.f)>.01)&&(u=t.SinCosSeries(!0,h,d,this._C1a)),f=(1+this._A1m1)*(u-this._B11)),w=this._calp0*h,T=n.hypot(this._salp0,this._calp0*d),T===0&&(T=d=t.tiny_),P=this._salp0,N=this._calp0*d,i&&s&t.DISTANCE&&(o.s12=this._b*((1+this._A1m1)*a+f)),s&t.LONGITUDE&&(C=this._salp0*h,L=d,x=n.copysign(1,this._salp0),v=s&t.LONG_UNROLL?x*(a-(Math.atan2(h,d)-Math.atan2(this._ssig1,this._csig1))+(Math.atan2(x*C,L)-Math.atan2(x*this._somg1,this._comg1))):Math.atan2(C*this._comg1-L*this._somg1,L*this._comg1+C*this._somg1),y=v+this._A3c*(a+(t.SinCosSeries(!0,h,d,this._C3a)-this._B31)),_=y/n.degree,o.lon2=s&t.LONG_UNROLL?this.lon1+_:n.AngNormalize(n.AngNormalize(this.lon1)+n.AngNormalize(_))),s&t.LATITUDE&&(o.lat2=n.atan2d(w,this._f1*T)),s&t.AZIMUTH&&(o.azi2=n.atan2d(P,N)),s&(t.REDUCEDLENGTH|t.GEODESICSCALE)&&(B=t.SinCosSeries(!0,h,d,this._C2a),G=(1+this._A2m1)*(B-this._B21),A=(this._A1m1-this._A2m1)*a+(f-G),s&t.REDUCEDLENGTH&&(o.m12=this._b*(O*(this._csig1*h)-this._dn1*(this._ssig1*d)-this._csig1*d*A)),s&t.GEODESICSCALE&&(E=this._k2*(h-this._ssig1)*(h+this._ssig1)/(this._dn1+O),o.M12=l+(E*h-d*A)*this._ssig1/this._dn1,o.M21=l-(E*this._ssig1-this._csig1*A)*h/O)),s&t.AREA&&(R=t.SinCosSeries(!1,h,d,this._C4a),this._calp0===0||this._salp0===0?(F=P*this.calp1-N*this.salp1,M=N*this.calp1+P*this.salp1):(F=this._calp0*this._salp0*(l<=0?this._csig1*(1-l)+c*this._ssig1:c*(this._csig1*c/(1+l)+this._ssig1)),M=n.sq(this._salp0)+n.sq(this._calp0)*this._csig1*d),o.S12=this._c2*Math.atan2(F,M)+this._A4*(Math.abs(a)<.01?t.SinCosSeries(!1,this._ssig1,this._csig1,this._C4a,a):R-this._B41)),i||(o.a12=a/n.degree),o):(o.a12=NaN,o)},e.GeodesicLine.prototype.Position=function(i,r){return this.GenPosition(!1,i,r)},e.GeodesicLine.prototype.ArcPosition=function(i,r){return this.GenPosition(!0,i,r)},e.GeodesicLine.prototype.GenSetDistance=function(i,r){i?this.SetArc(r):this.SetDistance(r)},e.GeodesicLine.prototype.SetDistance=function(i){var r;this.s13=i,r=this.GenPosition(!1,this.s13,t.ARC),this.a13=0+r.a12},e.GeodesicLine.prototype.SetArc=function(i){var r;this.a13=i,r=this.GenPosition(!0,this.a13,t.DISTANCE),this.s13=0+r.s12}})(qe.Geodesic,qe.GeodesicLine,qe.Math);const Wn=qe.Geodesic;class l2{constructor({semiMajorAxis:e,semiMinorAxis:n}){this.engine=u2({semiMajorAxis:e,semiMinorAxis:n})}get surfaceArea(){return 4*Math.PI*this.engine._c2}inverse(e,n,i,r,s={}){return _a(e,n),_a(i,r),this.engine.Inverse(e,n,i,r,kh(s))}direct(e,n,i,r,s={}){return this.line(e,n,i,s).position(r)}arcDirect(e,n,i,r,s={}){return this.line(e,n,i,s).arcPosition(r)}line(e,n,i,r={}){_a(e,n),gr(i);const s=kh(r),o=this.engine.Line(e,n,i,s|Wn.DISTANCE_IN);return{position(a,c,l,u){return gr(a),o.GenPosition(!1,a,s,u)},arcPosition(a){return gr(a),o.ArcPosition(a,s)}}}}function _a(t,e){if(!(Number.isFinite(t)&&Math.abs(t)<=90&&Number.isFinite(e)))throw new Error("Invalid geodesic coordinates")}function kh(t){return Wn.ALL&~(t.area?0:Wn.AREA)|(t.unrollLongitude?Wn.LONG_UNROLL:0)}function gr(t){if(!Number.isFinite(t))throw new Error("Nonfinite axis, azimuth, distance or arc")}Wn.ALL&~Wn.AREA;function u2({semiMajorAxis:t,semiMinorAxis:e}){return gr(t),gr(e),new Wn.Geodesic(t,(t-e)/t)}const f2=6378137,h2=6356752314245179e-9;let xa;class d2{constructor(e,n,i={}){if($h(e),$h(n),e.length!==n.length)throw new RangeError("Geodesic endpoint dimensions must match");const r=i.geodesic||p2(),s=r.inverse(e[1],e[0],n[1],n[0],{unrollLongitude:!0});if(!Number.isFinite(s.s12)||s.s12<0||!Number.isFinite(s.azi1)||!Number.isFinite(s.lon2))throw new RangeError("Unresolved geodesic path");this.size=e.length,this.length=s.s12,this.first=Object.freeze(Array.from(e));const o=Array.from(n);o[0]=s.lon2,this.length===0&&(o[0]=e[0],o[1]=e[1]),this.last=Object.freeze(o),this.line=r.line(e[1],e[0],s.azi1,{unrollLongitude:!0})}get start(){return this.first.slice()}get end(){return this.last.slice()}sample(e,n=new Array(this.size)){if(!Number.isFinite(e)||e<0||e>1)throw new RangeError("Geodesic fraction must be in [0, 1]");if(n.length!==this.size)throw new RangeError("Invalid geodesic sample output length");let i,r;if(e===0||this.length===0)i=this.first[0],r=this.first[1];else if(e===1)i=this.last[0],r=this.last[1];else{const o=this.line.position(this.length*e);i=o.lon2,r=o.lat2}const s=this.size===3?this.first[2]*(1-e)+this.last[2]*e:0;if(![i,r,s].every(Number.isFinite)||n instanceof Float32Array&&![i,r,s].every(o=>Number.isFinite(Math.fround(o))))throw new RangeError("Unrepresentable geodesic sample");return n[0]=i,n[1]=r,this.size===3&&(n[2]=s),n}sampleByDistance(e,n=new Array(this.size)){if(!Number.isFinite(e)||e<0||e>this.length)throw new RangeError("Distance must be within the geodesic path");return this.sample(this.length===0?0:e/this.length,n)}}function $h(t){if(t.length!==2&&t.length!==3||!Array.from(t).every(Number.isFinite)||Math.abs(t[1])>90)throw new RangeError("Expected finite longitude/latitude[/height], latitude in [-90, 90]")}function p2(){return xa||(xa=new l2({semiMajorAxis:f2,semiMinorAxis:h2})),xa}const m2=222e3,g2=6370972,Gh=50,si=Math.PI/180;function F0(t,e,n=4){const i=new d2(t,e);if(i.length<7&&n===4)return[t,e];const r=Math.min(64,Math.max(4,Math.round(i.length/m2))),s=n===4?r:Math.max(n,r+r%2);return Array.from({length:s+1},(o,a)=>{const c=i.sample(a/s);return[c[0],c[1]]})}function D0(t){if(t.length<2)return t;const e=[];for(let n=0;n<t.length-1;n++){const i=F0(t[n],t[n+1]);e.push(...i.slice(0,-1))}return e.push(t[t.length-1]),e}function U0(t,e){const n=[];for(let i=1;i<t.length;i++){const[r,s,o=0]=t[i-1],[a,c,l=0]=t[i],u=F0([r,s],[a,c],16),f=u.length-1;for(let h=0;h<f;h++){const d=h/f,[p,m]=u[h],g=o+(l-o)*d+4*e*d*(1-d);n.push([p,m,g])}}return t.length&&n.push(t[t.length-1]),n}function y2(t,e){const n=[];for(let i=1;i<t.length;i++){const[r,s,o=0]=t[i-1],[a,c,l=0]=t[i],u=Math.sin((c-s)*si/2)**2+Math.cos(s*si)*Math.cos(c*si)*Math.sin((a-r)*si/2)**2,f=2*Math.asin(Math.sqrt(Math.min(1,u))),h=Cn([r,s]),d=Cn([a,c]),p=g2*f*Math.max(0,e),m=l-o;n.push(t[i-1]);for(let g=1;g<Gh-1;g++){const b=g/(Gh-1),v=b*b*(3-2*b);let y=r+(a-r)*v,_=s+(c-s)*v;if(f>0&&Math.abs(Math.PI-f)>=.001){const T=Math.sin((1-v)*f),C=Math.sin(v*f),L=h[0]*T+d[0]*C,P=h[1]*T+d[1]*C,N=h[2]*T+d[2]*C;y=Math.atan2(P,L)/si,_=Math.atan2(N,Math.hypot(L,P))/si}const x=m<0?1-v:v,w=p===0?o+m*v:Math.min(o,l)+Math.sqrt(x*(p**2*(1-x)+m**2));n.push([y,_,w])}}return t.length&&n.push(t[t.length-1]),n}function V0(t,e,n){const i=k0(e[0]-t[0]),r=e[1]-t[1],s=Math.max(1,Math.ceil(Math.hypot(i,r)/2));n(t,0);for(let o=1;o<s;o++){const a=o/s;n([t[0]+i*a,t[1]+r*a],a)}}function k0(t){return Math.abs(t)>180&&Math.abs(t)<360?t-360*Math.sign(t):t}const Er=new Set,Tc=[];let Ac=!1;function b2(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;Er.size&&Er.clear();let s=$0(t,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a=0,c=0,l=0;if(i&&(s=M2(t,e,s,n)),t.length>80*n){a=t[0],c=t[1];let u=a,f=c;for(let h=n;h<r;h+=n){const d=t[h],p=t[h+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}for(zh(s,o,a,c,l);Tc.length;)zh(Tc.pop(),o,a,c,l);return o}function $0(t,e,n,i,r){let s=null;if(r===D2(t,e,n,i)>0)for(let o=e;o<n;o+=i)s=Wh(o/i|0,t[o],t[o+1],s);else for(let o=n-i;o>=e;o-=i)s=Wh(o/i|0,t[o],t[o+1],s);return s&&Lr(s,s.next)&&(Pr(s),s=s.next),s}function Yn(t,e=t){const n=e===t;let i=t,r;do r=!1,i!==i.next&&(Er.size===0||!Er.has(i))&&(Lr(i,i.next)||Ue(i.prev,i,i.next)===0)?((n||i===e)&&(e=i.prev),Ac=!0,Pr(i),i=i.prev,r=!0):(n||i!==e)&&(i=i.next,r=!n);while(r||i!==e);return e}function zh(t,e,n,i,r){r&&R2(t,n,i,r);let s=t,o=!1,a=r?v2(t):!1;for(;t.prev!==t.next;){const c=t.prev,l=t.next;if(Ue(c,t,l)<0&&(a||(r?x2(t,n,i,r):_2(t)))){e.push(c.i,t.i,l.i),Pr(t),t=l,s=l;continue}if(a=!1,t=l,t===s){if(Ac=!1,t=Yn(t),Ac){s=t;continue}if(!o){t=S2(t,e),s=t,o=!0;continue}w2(t);break}}}function v2(t){let e=t;do{if(Ue(e.prev,e,e.next)>=0)return!1;e=e.next}while(e!==t);return!0}function _2(t){const e=t.prev,n=t,i=t.next,r=e.x,s=n.x,o=i.x,a=e.y,c=n.y,l=i.y,u=Math.min(r,s,o),f=Math.min(a,c,l),h=Math.max(r,s,o),d=Math.max(a,c,l);let p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&!(r===p.x&&a===p.y)&&ro(r,a,s,c,o,l,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function x2(t,e,n,i){const r=t.prev,s=t,o=t.next,a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(a,c,l),p=Math.min(u,f,h),m=Math.max(a,c,l),g=Math.max(u,f,h),b=Lc(d,p,e,n,i),v=Lc(m,g,e,n,i);let y=t.prevZ;for(;y&&y.z>=b;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==o&&!(a===y.x&&u===y.y)&&ro(a,u,c,f,l,h,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.prevZ}let _=t.nextZ;for(;_&&_.z<=v;){if(_.x>=d&&_.x<=m&&_.y>=p&&_.y<=g&&_!==o&&!(a===_.x&&u===_.y)&&ro(a,u,c,f,l,h,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function S2(t,e){let n=t,i=!1;do{const r=n.prev,s=n.next.next;H0(r,n,n.next,s,!1)&&Rr(r,s)&&Rr(s,r)&&(e.push(r.i,n.i,s.i),Pr(n),Pr(n.next),n=t=s,i=!0),n=n.next}while(n!==t);return i?Yn(n):n}function w2(t){let e=t;do{let n=e.next.next;for(;n!==e.prev;){if(e.i!==n.i&&B2(e,n)){let i=j0(e,n);e=Yn(e,e.next),i=Yn(i,i.next),Tc.push(i,e);return}n=n.next}e=e.next}while(e!==t)}let Cc=!1;function M2(t,e,n,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,c=s<o-1?e[s+1]*i:t.length,l=$0(t,a,c,i,!1);l===l.next&&Er.add(l),r.push(N2(l))}r.sort(T2),C2(t.length/i,e.length),z0(n,n),Cc=!0;for(let s=0;s<r.length;s++)n=A2(r[s],n);return Cc=!1,Yn(n)}function T2(t,e){return t.x-e.x||t.y-e.y||(t.next.y-t.y)/(t.next.x-t.x)-(e.next.y-e.y)/(e.next.x-e.x)}function A2(t,e){const n=E2(t,e);if(!n)return e;const i=j0(n,t),r=i.next;z0(n,r.next),Yn(i.prev,i);const s=n.prev;return Ue(s,n,t)===0&&(s.x-n.x)*(t.x-n.x)+(s.y-n.y)*(t.y-n.y)<0?n:Yn(n,n.next)}const G0=16;let De=new Float64Array(0),io=0;const Ic=[],Ec=[];function C2(t,e){const n=Math.ceil((t+2*e)/G0)+e+2;De.length<n*4&&(De=new Float64Array(n*4)),io=0}function z0(t,e){let n=t;do{const i=io++;Ic[i]=n;let r=n.x,s=n.y,o=n.x,a=n.y,c=0;do{const u=n.next;n.z=i,u.x<r&&(r=u.x),u.x>o&&(o=u.x),u.y<s&&(s=u.y),u.y>a&&(a=u.y),n=u}while(++c<G0&&n!==e);Ec[i]=n;const l=i*4;De[l]=r,De[l+1]=s,De[l+2]=o,De[l+3]=a}while(n!==e)}function I2(t,e){const n=t.z*4;e.x<De[n]&&(De[n]=e.x),e.y<De[n+1]&&(De[n+1]=e.y),e.x>De[n+2]&&(De[n+2]=e.x),e.y>De[n+3]&&(De[n+3]=e.y)}function Hh(t){let e=Ec[t];for(;e.prev.next!==e;)e=e.next;return Ec[t]=e,e}function jh(t){let e=Ic[t];for(;e.prev.next!==e;)e=e.next;return Ic[t]=e,e}function E2(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,o;if(Lr(t,n))return n;for(let h=0,d=0;h<io;h++,d+=4){if(r<De[d+1]||r>De[d+3]||De[d]>i||De[d+2]<=s)continue;const p=Hh(h);n=jh(h);do{if(Lr(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const m=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(m<=i&&m>s&&(s=m,o=n.x<n.next.x?n:n.next,m===i))return o}n=n.next}while(n!==p)}if(!o)return null;const a=o.x,c=o.y,l=Math.min(r,c),u=Math.max(r,c);let f=1/0;for(let h=0,d=0;h<io;h++,d+=4){if(De[d+2]<a||De[d]>i||De[d+3]<l||De[d+1]>u)continue;const p=Hh(h);n=jh(h);do{if(i>=n.x&&n.x>=a&&i!==n.x&&ro(r<c?i:s,r,a,c,r<c?s:i,r,n.x,n.y)){const m=Math.abs(r-n.y)/(i-n.x);(Rr(n,t)||n.y===r&&n.next.y===r&&n.next.x>i)&&(m<f||m===f&&(n.x>o.x||n.x===o.x&&L2(o,n)))&&(o=n,f=m)}n=n.next}while(n!==p)}return o}function L2(t,e){return Ue(t.prev,t,e.prev)<0&&Ue(e.next,t,t.next)<0}const At=[];let ui=[],Un=new Uint32Array(0),nr=new Uint32Array(0);const ir=new Uint32Array(256);function R2(t,e,n,i){let r=t,s=0;do r.z=Lc(r.x,r.y,e,n,i),At[s++]=r,r=r.next;while(r!==t);P2(s);let o=null;for(let a=0;a<s;a++){const c=At[a];c.prevZ=o,o&&(o.nextZ=c),o=c}o.nextZ=null,At.fill(null,0,s),ui.fill(null,0,s)}function P2(t){if(t<=32){for(let e=1;e<t;e++){const n=At[e],i=n.z;let r=e-1;for(;r>=0&&At[r].z>i;)At[r+1]=At[r],r--;At[r+1]=n}return}Un.length<t&&(Un=new Uint32Array(t),nr=new Uint32Array(t),ui=new Array(t));for(let e=0;e<t;e++)Un[e]=At[e].z;_s(t,At,Un,ui,nr,0),_s(t,ui,nr,At,Un,8),_s(t,At,Un,ui,nr,16),_s(t,ui,nr,At,Un,24)}function _s(t,e,n,i,r,s){ir.fill(0);for(let a=0;a<t;a++)ir[n[a]>>>s&255]++;let o=0;for(let a=0;a<256;a++){const c=ir[a];ir[a]=o,o+=c}for(let a=0;a<t;a++){const c=n[a],l=ir[c>>>s&255]++;i[l]=e[a],r[l]=c}}function Lc(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function N2(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function ro(t,e,n,i,r,s,o,a){return(r-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function B2(t,e){const n=Lr(t,e)&&Ue(t.prev,t,t.next)>0&&Ue(e.prev,e,e.next)>0;return t.next.i!==e.i&&(n||Rr(t,e)&&Rr(e,t)&&(Ue(t.prev,t,e.prev)!==0||Ue(t,e.prev,e)!==0))&&!O2(t,e)&&(n||F2(t,e))}function Ue(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Lr(t,e){return t.x===e.x&&t.y===e.y}function H0(t,e,n,i,r=!0){const s=Ue(t,e,n),o=Ue(t,e,i),a=Ue(n,i,t),c=Ue(n,i,e);return(s>0&&o<0||s<0&&o>0)&&(a>0&&c<0||a<0&&c>0)?!0:r?!!(s===0&&xs(t,n,e)||o===0&&xs(t,i,e)||a===0&&xs(n,t,i)||c===0&&xs(n,e,i)):!1}function xs(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function O2(t,e){const n=Math.min(t.x,e.x),i=Math.max(t.x,e.x),r=Math.min(t.y,e.y),s=Math.max(t.y,e.y);let o=t;do{const a=o.next;if(o.x>i&&a.x>i||o.x<n&&a.x<n||o.y>s&&a.y>s||o.y<r&&a.y<r){o=a;continue}if(o.i!==t.i&&a.i!==t.i&&o.i!==e.i&&a.i!==e.i&&H0(o,a,t,e))return!0;o=a}while(o!==t);return!1}function Rr(t,e){return Ue(t.prev,t,t.next)<0?Ue(t,e,t.next)>=0&&Ue(t,t.prev,e)>=0:Ue(t,e,t.prev)<0||Ue(t,t.next,e)<0}function F2(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do{const o=n.next;n.y>s!=o.y>s&&r<(o.x-n.x)*(s-n.y)/(o.y-n.y)+n.x&&(i=!i),n=o}while(n!==t);return i}function j0(t,e){const n=Rc(t.i,t.x,t.y),i=Rc(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Wh(t,e,n,i){const r=Rc(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Pr(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ),Cc&&I2(t.prev,t.next)}function Rc(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function D2(t,e,n,i){let r=0;for(let s=e,o=n-i;s<n;s+=i)r+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return r}function U2(t){const e=[],n=[];for(const s of t)if(!(s.length<3)){e.length>0&&n.push(e.length/2);for(const o of s)e.push(o[0],o[1])}if(e.length===0)return[];const i=b2(e,n),r=[];for(let s=0;s<i.length;s+=3)r.push([[e[i[s]*2],e[i[s]*2+1]],[e[i[s+1]*2],e[i[s+1]*2+1]],[e[i[s+2]*2],e[i[s+2]*2+1]]]);return r}function V2(t,e){return t[0]===e[0]&&t[1]===e[1]}const Kh=new WeakMap;function W0(t,e){return t+360*Math.round((e-t)/360)}function qh(t,e){if(!t.length)return t;let n=t[0][0],i=W0(n,e);return t.map(([r,s])=>(i+=k0(r-n),n=r,[i,s]))}function K0(t){const e=Kh.get(t);if(e)return e;const n=t[0]?.[0]?.[0]??0,i=qh(t[0]??[],n);let r=n,s=n;for(const[c]of i)r=Math.min(r,c),s=Math.max(s,c);const o=(r+s)/2,a={rings:[i,...t.slice(1).map(c=>qh(c,o))],longitude:o};return Kh.set(t,a),a}function di(t,e,n,i){const r=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.hypot(n[0]-e[0],n[1]-e[1]),o=Math.hypot(t[0]-n[0],t[1]-n[1]);if(Math.max(r,s,o)<=8){i(t),i(e),i(n);return}if(s>r&&s>=o)return di(e,n,t,i);if(o>r)return di(n,t,e,i);const a=[(t[0]+e[0])/2,(t[1]+e[1])/2];di(t,a,n,i),di(a,e,n,i)}function q0(t,e,n,i=!1){const r=[],s=[],o=[],a=(c,l,u,f)=>{r.push(c[0],c[1],l),s.push(u),o.push(f)};for(let c=0;c<t.length;c++){const l=n?Math.max(0,e[c]??0):0;for(const u of t[c]){const f=i?K0(u).rings:u;for(const h of U2(f))if(i)di(h[0],h[1],h[2],d=>a(d,l,c,1));else for(const d of h)a(d,l,c,1);if(!(!n||l===0))for(const h of f){if(h.length<2)continue;const d=V2(h[0],h[h.length-1])?h.length-1:h.length;for(let p=0;p<d;p++){const m=h[p],g=h[(p+1)%d],b=g[0]-m[0],v=g[1]-m[1],y=Math.hypot(b,v)||1,_=Math.max(.48,Math.min(.86,.66+(v*-.4-b*.6)/y*.18));a(m,0,c,_),a(g,0,c,_),a(g,l,c,_),a(m,0,c,_),a(g,l,c,_),a(m,l,c,_)}}}}return{positions:Float32Array.from(r),featureIndexes:Uint32Array.from(s),shades:Float32Array.from(o)}}function X0(t,e,n){return n.projection==="globe"?cu([t],e,n):au(t,e,i=>n.project(i))}function au(t,e,n){if(t.length<3)return!1;let i=!1;const r=t[t.length-1];let[s,o]=n?n(r):r;for(const a of t){const[c,l]=n?n(a):a;o>e[1]!=l>e[1]&&e[0]<s+(c-s)*(e[1]-o)/(l-o)&&(i=!i),s=c,o=l}return i}function cu(t,e,n){if(n.projection==="globe"){const[r,s]=n.unproject(e),o=K0(t),a=W0(r,o.longitude);let c=!1;for(const l of o.rings)au(l,[a,s])&&(c=!c);return c}let i=!1;for(const r of t)X0(r,e,n)&&(i=!i);return i}const so=40075016686e-3,Xh=85.05112878;function k2(t,e){const n=Math.max(-Xh,Math.min(Xh,e)),i=(t+180)/360*so,r=so/(2*Math.PI)*(Math.PI-Math.asinh(Math.tan(n*Math.PI/180)));return[i,r]}function $2(t,e){const n=t/so*360-180,i=Math.atan(Math.sinh(Math.PI-2*Math.PI*e/so))*180/Math.PI;return[n,i]}function G2(t,e,n,i){const r=new Map;for(let o=0;o<t.length;o+=2){const[a,c]=k2(t[o],t[o+1]),l=n(a,c);let u=r.get(l);u||r.set(l,u={count:0,weightSum:0}),u.count++,u.weightSum+=e[o/2]}const s=[];for(const[o,a]of r){const c=i(o).map(([u,f])=>$2(u,f)),l=c.reduce((u,[f])=>u+f,0)/c.length;s.push({ring:c,stats:a,centerLongitude:l})}return s}function z2(t,e,n=!1){const i=[],r=[];for(let s=0;s<t.length;s++){const o=t[s].ring,a=[e[s*4],e[s*4+1],e[s*4+2],e[s*4+3]],c=l=>{i.push(l[0],l[1]),r.push(a[0],a[1],a[2],a[3])};for(let l=1;l<o.length-1;l++)n?di(o[0],o[l],o[l+1],c):(c(o[0]),c(o[l]),c(o[l+1]))}return{positions:Float32Array.from(i),vertColors:Float32Array.from(r)}}function H2(t,e,n){if(n.projection==="globe"){const[i,r]=n.unproject(e);if(!Number.isFinite(i))return null;for(let s=0;s<t.length;s++){const{ring:o,centerLongitude:a}=t[s],c=i+360*Math.round((a-i)/360);if(au(o,[c,r]))return s}return null}for(let i=0;i<t.length;i++)if(X0(t[i].ring,e,n))return i;return null}const Y0=`#version 300 es
in vec2 a_pos;
in float a_size;
in vec4 a_color;
out vec4 v_color;
#ifdef POINT_ELEVATION
in float a_elevation;
#endif
#ifdef POINT_STROKE
in float a_stroke_width;
in vec4 a_stroke_color;
out float v_inner_radius;
out vec4 v_stroke_color;
#endif
${Mt}
void main(void) {
#ifdef POINT_ELEVATION
  gl_Position = screenToNdc(projectToScreen(a_pos, a_elevation));
#else
  gl_Position = screenToNdc(projectToScreen(a_pos));
#endif
  gl_PointSize = a_size * u_dpr;
  v_color = a_color;
#ifdef POINT_STROKE
  v_inner_radius = max(0.0, 0.5 - a_stroke_width / max(a_size, 0.001));
  v_stroke_color = a_stroke_color;
#endif
}
`,Z0=`#version 300 es
precision highp float;
in vec4 v_color;
#ifdef POINT_STROKE
in float v_inner_radius;
in vec4 v_stroke_color;
#endif
out vec4 fragColor;
void main(void) {
  vec2 offset = gl_PointCoord - 0.5;
#if defined(POINT_SQUARE)
  float radius = max(abs(offset.x), abs(offset.y));
#elif defined(POINT_DIAMOND)
  float radius = abs(offset.x) + abs(offset.y);
#else
  float radius = length(offset);
#endif
  if (radius > 0.5 || v_color.a < 0.0) discard;
#ifdef POINT_STROKE
  fragColor = radius > v_inner_radius ? v_stroke_color : v_color;
#else
  fragColor = v_color;
#endif
}
`;function j2(t,e,n,i){const r=new Float32Array(t.length*4),s=new Float32Array(t.length*3);return t.forEach((o,a)=>{const c=e[o];V(c,`Icon missing from iconMapping: ${o}`),V(!(c.width<=0||c.height<=0),`iconMapping.${o} requires positive width and height`),r.set([c.x/n,c.y/i,(c.x+c.width)/n,(c.y+c.height)/i],a*4),s.set([c.width/c.height,(c.anchorX??c.width/2)/c.width,(c.anchorY??c.height/2)/c.height],a*3)}),{uvRects:r,layouts:s}}function Zn(t,e){return new Promise((n,i)=>{const r=new Image,s=()=>{r.onload=null,r.onerror=null,e?.removeEventListener("abort",o)},o=()=>{s(),r.src="",i(new DOMException("Image load canceled","AbortError"))};if(e?.aborted){o();return}r.crossOrigin="anonymous",r.onload=()=>{s(),n(r)},r.onerror=()=>{s(),i(new Error(`[l7] Image load failed: ${t}`))},e?.addEventListener("abort",o,{once:!0}),r.src=t})}const W2=Symbol.for("@antv/l7@3/loaders");function lu(){const t=globalThis;return t[W2]??={}}function K2(t,e,n){const i=Math.min(1,n/Math.max(t,e));return[Math.max(1,Math.round(t*i)),Math.max(1,Math.round(e*i))]}async function q2(t,e){const n=await t.getImageCount();let i=await t.getImage();for(let r=1;r<n;r++){const s=await t.getImage(r);Math.abs(s.getWidth()-e)<Math.abs(i.getWidth()-e)&&(i=s)}return i}function X2(t){return[t[0],t[1],t[2],t[3]]}async function uu(t,e,n){const i=lu().cog;V(i,'Import "@antv/l7/loaders/cog" before loading a COG URL');const r=i.fromUrl,s=await r(t,{},n),o=await s.getImage(),[a,c]=K2(o.getWidth(),o.getHeight(),e),l=await q2(s,a);return{base:o,image:l,width:a,height:c,bounds:X2(o.getBoundingBox())}}async function Y2(t,e,n){const{image:i,width:r,height:s,bounds:o}=await uu(t,e,n),a=await i.readRGB({width:r,height:s,interleave:!0,resampleMethod:"bilinear",signal:n}),c=Math.max(3,Math.floor(a.length/(r*s))),l=new Uint8Array(r*s*4);for(let u=0;u<r*s;u++)l[u*4]=a[u*c],l[u*4+1]=a[u*c+1],l[u*4+2]=a[u*c+2],l[u*4+3]=c>3?a[u*c+3]:255;return{bounds:o,width:r,height:s,pixels:l}}async function Z2(t,e,n,i){const{base:r,image:s,width:o,height:a,bounds:c}=await uu(t,e,i),l=await s.readRasters({samples:n,width:o,height:a,resampleMethod:"nearest",signal:i});return{bounds:c,width:o,height:a,bands:l,noData:s.getGDALNoData()??r.getGDALNoData()}}async function J2(t,e,n){const{image:i,width:r,height:s,bounds:o}=await uu(t,e,n),a=await i.readRasters({samples:[0],width:r,height:s,interleave:!0,resampleMethod:"bilinear",signal:n}),c=i.getGDALNoData(),l=Float32Array.from(a,u=>Number.isFinite(u)&&u!==c?u:0);return{bounds:o,width:r,height:s,elevations:l}}function J0(t,e,n,i){if(!Number.isFinite(e)||e===i)return null;if(t==="band")return e;if(!Number.isFinite(n)||n===i)return null;let r;switch(t){case"add":r=e+n;break;case"subtract":r=e-n;break;case"multiply":r=e*n;break;case"divide":r=e/n;break;case"normalizedDifference":r=(e-n)/(e+n);break}return Number.isFinite(r)?r:null}function Q2(t,e){const{bounds:n,width:i,height:r,bands:[s,o],noData:a}=t,[c,l]=e.domain??(e.operation==="normalizedDifference"?[-1,1]:[0,255]);V(c<l,"Raster analysis domain must be strictly increasing");const u=new Uint8Array(i*r*4);for(let f=0;f<i*r;f++){const h=J0(e.operation,s[f],o?.[f],a);if(h===null)continue;const d=Math.round(255*Math.max(0,Math.min(1,(h-c)/(l-c)))),p=f*4;u[p]=d,u[p+1]=d,u[p+2]=d,u[p+3]=255}return{bounds:n,width:i,height:r,pixels:u}}function eI(){const t=[{shade:1,vertices:[[-1,-1,1],[1,-1,1],[1,1,1],[-1,-1,1],[1,1,1],[-1,1,1]]},{shade:.82,vertices:[[-1,-1,0],[1,-1,0],[1,-1,1],[-1,-1,0],[1,-1,1],[-1,-1,1]]},{shade:.7,vertices:[[1,-1,0],[1,1,0],[1,1,1],[1,-1,0],[1,1,1],[1,-1,1]]},{shade:.62,vertices:[[1,1,0],[-1,1,0],[-1,1,1],[1,1,0],[-1,1,1],[1,1,1]]},{shade:.74,vertices:[[-1,1,0],[-1,-1,0],[-1,-1,1],[-1,1,0],[-1,-1,1],[-1,1,1]]}],e=[],n=[];for(const i of t)for(const r of i.vertices)e.push(...r),n.push(i.shade);return{corners:Float32Array.from(e),shades:Float32Array.from(n)}}function tI(t){const[e,n,i,r]=t.bounds,s=new Float32Array((t.width-1)*(t.height-1)*6*3),o=new Float32Array((t.width-1)*(t.height-1)*6*2);let a=0,c=0;const l=(u,f)=>{const h=u/(t.width-1),d=f/(t.height-1);s[a++]=e+h*(i-e),s[a++]=r-d*(r-n),s[a++]=t.elevations[f*t.width+u],o[c++]=h,o[c++]=d};for(let u=0;u<t.height-1;u++)for(let f=0;f<t.width-1;f++)l(f,u),l(f+1,u),l(f+1,u+1),l(f,u),l(f+1,u+1),l(f,u+1);return{positions:s,uvs:o}}function nI(t){const e=Array.isArray(t)?t:t&&typeof t=="object"&&"length"in t&&"get"in t?Array.from({length:t.length},(n,i)=>t.get(i)):[];return V(e.every(n=>typeof n=="number"&&Number.isFinite(n)),"trips.timestamps must contain only finite numbers"),e}function dn(t,e){this.x=t,this.y=e}dn.prototype={clone(){return new dn(this.x,this.y)},add(t){return this.clone()._add(t)},sub(t){return this.clone()._sub(t)},multByPoint(t){return this.clone()._multByPoint(t)},divByPoint(t){return this.clone()._divByPoint(t)},mult(t){return this.clone()._mult(t)},div(t){return this.clone()._div(t)},rotate(t){return this.clone()._rotate(t)},rotateAround(t,e){return this.clone()._rotateAround(t,e)},matMult(t){return this.clone()._matMult(t)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(t){return this.x===t.x&&this.y===t.y},dist(t){return Math.sqrt(this.distSqr(t))},distSqr(t){const e=t.x-this.x,n=t.y-this.y;return e*e+n*n},angle(){return Math.atan2(this.y,this.x)},angleTo(t){return Math.atan2(this.y-t.y,this.x-t.x)},angleWith(t){return this.angleWithSep(t.x,t.y)},angleWithSep(t,e){return Math.atan2(this.x*e-this.y*t,this.x*t+this.y*e)},_matMult(t){const e=t[0]*this.x+t[1]*this.y,n=t[2]*this.x+t[3]*this.y;return this.x=e,this.y=n,this},_add(t){return this.x+=t.x,this.y+=t.y,this},_sub(t){return this.x-=t.x,this.y-=t.y,this},_mult(t){return this.x*=t,this.y*=t,this},_div(t){return this.x/=t,this.y/=t,this},_multByPoint(t){return this.x*=t.x,this.y*=t.y,this},_divByPoint(t){return this.x/=t.x,this.y/=t.y,this},_unit(){return this._div(this.mag()),this},_perp(){const t=this.y;return this.y=this.x,this.x=-t,this},_rotate(t){const e=Math.cos(t),n=Math.sin(t),i=e*this.x-n*this.y,r=n*this.x+e*this.y;return this.x=i,this.y=r,this},_rotateAround(t,e){const n=Math.cos(t),i=Math.sin(t),r=e.x+n*(this.x-e.x)-i*(this.y-e.y),s=e.y+i*(this.x-e.x)+n*(this.y-e.y);return this.x=r,this.y=s,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:dn};dn.convert=function(t){if(t instanceof dn)return t;if(Array.isArray(t))return new dn(+t[0],+t[1]);if(t.x!==void 0&&t.y!==void 0)return new dn(+t.x,+t.y);throw new Error("Expected [x, y] or {x, y} point format")};class Q0{constructor(e,n,i,r,s){for(this.properties=Object.create(null),this.extent=i,this.type=0,this.id=void 0,this._pbf=e,this._geometry=-1,this._keys=r,this._values=s;e.pos<n;){const o=e.readVarint();if(o===8)this.id=e.readVarint();else if(o===18){const a=e.readVarint()+e.pos;for(;e.pos<a;){const c=r[e.readVarint()],l=s[e.readVarint()];this.properties[c]=l}}else o===24?this.type=e.readVarint():(o===34&&(this._geometry=e.pos),e.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");const e=this._pbf;e.pos=this._geometry;const n=e.readVarint()+e.pos,i=[];let r,s=1,o=0,a=0,c=0;for(;e.pos<n;){if(o<=0){const l=e.readVarint();if(s=l&7,o=l>>3,o===0)continue}if(o--,s===1)a+=e.readSVarint(),c+=e.readSVarint(),r&&i.push(r),r=[new dn(a,c)];else if(s===2)a+=e.readSVarint(),c+=e.readSVarint(),r&&r.push(new dn(a,c));else if(s===7)r&&r.push(r[0].clone());else throw new Error(`unknown command ${s}`)}return r&&i.push(r),i}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");const e=this._pbf;e.pos=this._geometry;const n=e.readVarint()+e.pos;let i=1,r=0,s=0,o=0,a=1/0,c=-1/0,l=1/0,u=-1/0;for(;e.pos<n;){if(r<=0){const f=e.readVarint();if(i=f&7,r=f>>3,r===0)continue}if(r--,i===1||i===2)s+=e.readSVarint(),o+=e.readSVarint(),s<a&&(a=s),s>c&&(c=s),o<l&&(l=o),o>u&&(u=o);else if(i!==7)throw new Error(`unknown command ${i}`)}return[a,l,c,u]}toGeoJSON(e,n,i){const r=this.extent*Math.pow(2,i),s=this.extent*e,o=this.extent*n,a=this.loadGeometry();function c(h){return[(h.x+s)*360/r-180,360/Math.PI*Math.atan(Math.exp((1-(h.y+o)*2/r)*Math.PI))-90]}function l(h){return h.map(c)}let u;if(this.type===1){const h=[];for(const p of a)h.push(p[0]);const d=l(h);u=h.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){const h=a.map(l);u=h.length===1?{type:"LineString",coordinates:h[0]}:{type:"MultiLineString",coordinates:h}}else if(this.type===3){const h=iI(a),d=[];for(const p of h)d.push(p.map(l));u=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");const f={type:"Feature",geometry:u,properties:this.properties};return this.id!=null&&(f.id=this.id),f}}Q0.types=["Unknown","Point","LineString","Polygon"];function iI(t){const e=t.length;if(e<=1)return[t];const n=[];let i,r;for(let s=0;s<e;s++){const o=rI(t[s]);o!==0&&(r===void 0&&(r=o<0),r===o<0?(i&&n.push(i),i=[t[s]]):i&&i.push(t[s]))}return i&&n.push(i),n}function rI(t){let e=0;for(let n=0,i=t.length,r=i-1,s,o;n<i;r=n++)s=t[n],o=t[r],e+=(o.x-s.x)*(s.y+o.y);return e}class sI{constructor(e,n){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=e,this._keys=[],this._values=[],this._features=[],n===void 0&&(n=e.length);e.pos<n;){const i=e.readVarint();i===10?this.name=e.readString():i===18?(this._features.push(e.pos),e.skip(i)):i===26?this._keys.push(e.readString()):i===34?this._values.push(oI(e)):i===40?this.extent=e.readVarint():i===120?this.version=e.readVarint():e.skip(i)}this.length=this._features.length}feature(e){if(e<0||e>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[e];const n=this._pbf.readVarint()+this._pbf.pos;return new Q0(this._pbf,n,this.extent,this._keys,this._values)}}function oI(t){let e=null;const n=t.readVarint()+t.pos;for(;t.pos<n;){const i=t.readVarint();e=i===10?t.readString():i===21?t.readFloat():i===25?t.readDouble():i===32?t.readVarint(!0):i===40?t.readVarint():i===48?t.readSVarint():i===56?t.readBoolean():(t.skip(i),null)}if(e==null)throw new Error("unknown feature value");return e}class aI{constructor(e,n=e.length){const i=Object.create(null);for(;e.pos<n;){const r=e.readVarint();if(r===26){const s=new sI(e,e.readVarint()+e.pos);s.length&&(i[s.name]=s)}else e.skip(r)}this.layers=i}}const Yh=65536*65536,cI=12,lI=32,ey=new TextDecoder,uI=0,fI=1,Zh=2,hI=5;class dI{constructor(e){this.buf=ArrayBuffer.isView(e)?e:new Uint8Array(e),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(e,n,i=this.length){let r;for(;r=this.nextField(i);)e(r,n,this);return n}readMessage(e,n){return this.readFields(e,n,this.readVarint()+this.pos)}readFixed32(){const e=this.dataView.getUint32(this.pos,!0);return this.pos+=4,e}readSFixed32(){const e=this.dataView.getInt32(this.pos,!0);return this.pos+=4,e}readFixed64(){const e=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*Yh;return this.pos+=8,e}readSFixed64(){const e=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*Yh;return this.pos+=8,e}readFloat(){const e=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,e}readDouble(){const e=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,e}readVarint(e){const n=this.buf,i=n[this.pos++];if(i<128)return i;let r=i&127,s;return s=n[this.pos++],r|=(s&127)<<7,s<128||(s=n[this.pos++],r|=(s&127)<<14,s<128)||(s=n[this.pos++],r|=(s&127)<<21,s<128)?r:(s=n[this.pos],r|=(s&15)<<28,pI(r,e,this))}readSVarint(){const e=this.readVarint();return e<4294967296?e>>>1^-(e&1):e%2===1?(e+1)/-2:e/2}readBoolean(){return!!this.readVarint()}readString(){const e=this.readVarint()+this.pos,n=this.pos;return this.pos=e,e-n>=(this.buf[n]<128?cI:lI)?ey.decode(this.buf.subarray(n,e)):mI(this.buf,n,e)}readBytes(){const e=this.readVarint()+this.pos,n=this.buf.subarray(this.pos,e);return this.pos=e,n}readPackedVarint(e=[],n){const i=this.readPackedEnd(),r=this.buf;let s=this.pos;for(;s<i;){const o=r[s];if(o<128){e.push(o),s++;continue}const a=r[s+1];if(a<128){e.push(o&127|a<<7),s+=2;continue}this.pos=s,e.push(this.readVarint(n)),s=this.pos}return this.pos=s,e}readPackedSVarint(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readSVarint());return e}readPackedBoolean(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readBoolean());return e}readPackedFloat(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readFloat());return e}readPackedDouble(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readDouble());return e}readPackedFixed32(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readFixed32());return e}readPackedSFixed32(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readSFixed32());return e}readPackedFixed64(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readFixed64());return e}readPackedSFixed64(e=[]){const n=this.readPackedEnd();for(;this.pos<n;)e.push(this.readSFixed64());return e}readPackedEnd(){return this.type===Zh?this.readVarint()+this.pos:this.pos+1}nextField(e=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=e)return 0;const n=this.readVarint();return this.type=n&7,this._valueStart=this.pos,n>>>3}skip(e){const n=e&7;if(n===uI)for(;this.buf[this.pos++]>127;);else if(n===Zh)this.pos=this.readVarint()+this.pos;else if(n===hI)this.pos+=4;else if(n===fI)this.pos+=8;else throw new Error(`Unimplemented type: ${n}`)}}function pI(t,e,n){const i=n.buf;let r,s;if(s=i[n.pos++],r=(s&112)>>4,s<128||(s=i[n.pos++],r|=(s&127)<<3,s<128)||(s=i[n.pos++],r|=(s&127)<<10,s<128)||(s=i[n.pos++],r|=(s&127)<<17,s<128)||(s=i[n.pos++],r|=(s&127)<<24,s<128)||(s=i[n.pos++],r|=(s&1)<<31,s<128))return oi(t,r,e);throw new Error("Expected varint not more than 10 bytes")}function oi(t,e,n){return n?e*4294967296+(t>>>0):(e>>>0)*4294967296+(t>>>0)}function mI(t,e,n){let i="";for(let r=e;r<n;r++){let s=t[r];if(s>127){const o=t[r+1]^128,a=t[r+2]^128;if(s>=194&&s<224&&o<64&&r+1<n)s=(s&31)<<6|o,r++;else if((s&240)===224&&o<64&&a<64&&r+2<n&&(s=(s&15)<<12|o<<6|a)>=2048&&(s<55296||s>57343))r+=2;else return ey.decode(t.subarray(e,n))}i+=String.fromCharCode(s)}return i}function gI(t,e,n,i){const r=new aI(new dI(t)),s={points:[],lines:[],polygons:[]},o=n??Object.keys(r.layers);for(const a of o){const c=r.layers[a];if(c)for(let l=0;l<c.length;l++){const u=c.feature(l).toGeoJSON(e.x,e.y,e.z),f={...u.properties??{},sourceLayer:a,...u.id===void 0?{}:{id:u.id}},h=typeof i=="string"?i:i?.[a],d=h===void 0?u.id:u.properties?.[h],p={...typeof d=="string"||typeof d=="number"?{id:JSON.stringify([a,d])}:{},properties:f},m=u.geometry;if(m.type==="Point")s.points.push({...p,geometry:m});else if(m.type==="MultiPoint")for(const g of m.coordinates)s.points.push({...p,geometry:{type:"Point",coordinates:g}});else m.type==="LineString"?s.lines.push({geometry:{type:"MultiLineString",coordinates:[m.coordinates]},...p}):m.type==="MultiLineString"?s.lines.push({...p,geometry:m}):m.type==="Polygon"?s.polygons.push({geometry:{type:"MultiPolygon",coordinates:[m.coordinates]},...p}):m.type==="MultiPolygon"&&s.polygons.push({...p,geometry:m})}}return s}const Jh=200;function yI(t,e,n){const i=[...e.filter((a,c)=>c%16===0),...e.filter((a,c)=>c%4===0&&c%16!==0),...e.filter((a,c)=>c%4!==0)],r=new Float32Array(i.length*3),s=new Float32Array(i.length*4),o=[0,0,0];for(let a=0;a<i.length;a++){const c=i[a];r.set(t.positions.subarray(c*3,c*3+3),a*3),s.set(t.colors.subarray(c*4,c*4+4),a*4),o[0]+=t.positions[c*3],o[1]+=t.positions[c*3+1],o[2]+=t.positions[c*3+2]}return i.length&&(o[0]/=i.length,o[1]/=i.length,o[2]/=i.length),{positions:r,colors:s,center:o,counts:[Math.ceil(i.length/16),Math.ceil(i.length/4),i.length],...n&&{indexes:Uint32Array.from(i)}}}function bI(t,e,n=!1){if(!e||t.pointCount===0)return[{positions:t.positions,colors:t.colors,center:[0,0,0],counts:[t.pointCount,t.pointCount,t.pointCount]}];const i=new Map;for(let r=0;r<t.pointCount;r++){const s=t.positions[r*3],o=t.positions[r*3+1],a=`${Math.floor(s/Jh)},${Math.floor(o/Jh)}`,c=i.get(a);c?c.push(r):i.set(a,[r])}return[...i.values()].map(r=>yI(t,r,n))}function vI(t,e,n){return e<.03||n>.45?t[0]:e<.1||n>.22?t[1]:t[2]}function _I(t,e){const n=t[1]+e[1]/111320;return[t[0]+e[0]/(111320*Math.cos(t[1]*Math.PI/180)),n]}async function xI(t,e){const n=lu().pointCloud;V(n,'Import "@antv/l7/loaders/point-cloud" before loading a point cloud URL');const i=n.load,r=await i(t,[n.PLYLoader,n.LASLoader],{core:{worker:!0,fetch:{signal:e}}}),s=r.attributes.POSITION?.value;V(s,"Point cloud file is missing the POSITION attribute");const o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let l=0;l<s.length;l+=3)o[0]=Math.min(o[0],s[l]),o[1]=Math.min(o[1],s[l+1]),o[2]=Math.min(o[2],s[l+2]),o[3]=Math.max(o[3],s[l]),o[4]=Math.max(o[4],s[l+1]),o[5]=Math.max(o[5],s[l+2]);const a=[(o[0]+o[3])/2,(o[1]+o[4])/2,o[2]],c=new Float32Array(s.length);for(let l=0;l<s.length;l+=3)c[l]=s[l]-a[0],c[l+1]=s[l+1]-a[1],c[l+2]=s[l+2]-a[2];return{positions:c,colors:r.attributes.COLOR_0?.value}}function SI(t,e,n){V(t.positions.length%3===0,"point-cloud.positions length must be a multiple of 3");const i=t.positions.length/3,r=t.positions instanceof Float32Array?t.positions:Float32Array.from(t.positions),s=new Float32Array(i*4),o=Et(e);if(!t.colors){for(let c=0;c<i;c++)s.set([o[0],o[1],o[2],o[3]*n],c*4);return{positions:r,colors:s,pointCount:i}}const a=t.colors.length/i;V(a===3||a===4,"point-cloud.colors must contain RGB or RGBA values for each point");for(let c=0;c<i;c++){const l=c*a,u=c*4;s[u]=t.colors[l]/255,s[u+1]=t.colors[l+1]/255,s[u+2]=t.colors[l+2]/255,s[u+3]=(a===4?t.colors[l+3]/255:1)*n}return{positions:r,colors:s,pointCount:i}}function Ss(t){return Array.isArray(t)&&t.length===2&&t.every(e=>typeof e=="number"&&Number.isFinite(e))}function ty(t){if(Array.isArray(t)){V(t.length===4&&t.every(s=>typeof s=="number"&&Number.isFinite(s)),"bitmap.bounds must contain four finite numbers");const[e,n,i,r]=t;return[[e,r],[i,r],[i,n],[e,n]]}return V(t&&Ss(t.topLeft)&&Ss(t.topRight)&&Ss(t.bottomRight)&&Ss(t.bottomLeft),"bitmap.bounds requires four corners with finite coordinates"),[t.topLeft,t.topRight,t.bottomRight,t.bottomLeft]}function oo(t,e=1,n){const[i,r,s,o]=t,a=new Float32Array(e*e*12),c=new Float32Array(a.length),l=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];let u=0;for(let f=0;f<e;f++)for(let h=0;h<e;h++)for(const[d,p]of l){const m=(h+d)/e,g=(f+p)/e,b=(1-g)*(1-m),v=(1-g)*m;a[u]=b*i[0]+v*r[0]+g*(m*s[0]+(1-m)*o[0]),a[u+1]=n?.(g)??b*i[1]+v*r[1]+g*(m*s[1]+(1-m)*o[1]),c[u]=m,c[u+1]=g,u+=2}return{positions:a,uvs:c}}const ny=`
in vec2 a_pos;
in vec2 a_uv;
out vec2 v_uv;
${Mt}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  v_uv = a_uv;
}
`,wI=`#version 300 es${ny}`,MI=`#version 300 es
#define PROJECT_UNWRAPPED${ny}`,TI=`#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_texture;
uniform float u_opacity;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_texture, v_uv);
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`;function iy(t,e,n,i,r,s=wI){const o=e.add(ry(t,`${n}-texture`,r));return sy(t,e,n,i,o,s)}function ry(t,e,n){return t.createTexture({id:e,data:"pixels"in n?n.pixels:n,width:n.width,height:n.height,format:"rgba8unorm",sampler:{magFilter:"linear",minFilter:"linear"}})}function sy(t,e,n,i,r,s){return e.add(new Ge(t,{id:n,vs:s,fs:TI,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_uv",stepMode:"vertex",format:"float32x2"}],vertexCount:i.positions.length/2,attributes:{a_pos:e.add(t.createBuffer({data:i.positions})),a_uv:e.add(t.createBuffer({data:i.uvs}))},bindings:{u_texture:r},parameters:at}))}function fu(t,e,n,i){t.props.uniforms={...gt(n),u_opacity:i},t.draw(e)}const ws=85.05112878,AI=256;function oy(t,e,n){const i=2**t,r=e/i*360-180,s=(e+1)/i*360-180,o=Pc(n,t),a=Pc(n+1,t);return[[r,o],[s,o],[s,a],[r,a]]}function CI({z:t,x:e,y:n},i,r=t){const s=oy(t,e,n),o=2**Math.max(0,6-t),a=i?oo(s,o,c=>Pc(n+c,t)):oo(s);if(r<t){const c=2**(t-r),l=hu(e,c),u=n%c;for(let f=0;f<a.uvs.length;f+=2)a.uvs[f]=(l+a.uvs[f])/c,a.uvs[f+1]=(u+a.uvs[f+1])/c}return a}function In(t,e){const n=2**(t.z-e);return{z:e,x:Math.floor(t.x/n),y:Math.floor(t.y/n)}}function Eo(t,e=22,n=!1,i=1/0,r=0){const s=Math.max(0,Math.min(e,Math.floor(t.zoom)+r));if(t instanceof Ft)return cy(t,s);if(t.projection)return[];const o=2**s;let a=1/0,c=-1/0,l=1/0,u=-1/0;for(const[b,v]of[[0,0],[t.width,0],[0,t.height],[t.width,t.height]]){const[y,_]=t.unproject([b,v]);a=Math.min(a,y),c=Math.max(c,y),l=Math.min(l,Math.max(-ws,Math.min(ws,_))),u=Math.max(u,Math.max(-ws,Math.min(ws,_)))}const f=Math.max(0,Math.floor(Qh(u,o))-1),h=Math.min(o-1,Math.floor(Qh(l,o))+1);let d=Math.floor((a+180)/360*o)-1,p=Math.floor((c+180)/360*o)+1;if(Number.isFinite(i)&&(t.wrapLongitude===!1&&(d=Math.max(0,d),p=Math.min(o-1,p)),(p-d+1)*(h-f+1)>i)){if(s>0)return Eo(t,s-1,n,i,r);const b=Math.floor(t.centerWorld[0]/512);d=Math.max(d,b-Math.floor(i/2)),p=Math.min(p,d+i-1)}const m=new Set;if(n)for(let b=d;b<=p;b++)m.add(b);else if(c-a>=360)for(let b=0;b<o;b++)m.add(b);else for(let b=d;b<=p;b++)m.add(hu(b,o));const g=[];for(const b of m)for(let v=f;v<=h;v++)g.push({z:s,x:b,y:v});return g}function ay(t,e){if(!(t instanceof Ft))return Eo(t,e,!0);const n=2*Math.PI*t.radius,i=Math.max(0,Math.min(Math.floor(e),Math.round(Math.log2(n/AI)))),r=cy(t,i);if(!t.mercator?.wrapLongitude)return r;const s=2**i,o=t.mercator.centerWorld[0]*s/512;return r.map(a=>({...a,x:a.x-Math.round((a.x+.5-o)/s)*s}))}function cy(t,e){const n=[],i=(r,s,o)=>{const[a,,c]=oy(r,s,o),[l,u]=a,[f,h]=c,d=(u+h)/2,p=[(l+f)/2,d],m=(u-h+(f-l)*Math.cos(d*Math.PI/180))*Math.PI/360,g=2*Math.sin(Math.min(Math.PI,m)/2)+1e-12;if(t.projectDepth(p)>1+g)return;const[b,v]=t.projectGlobe(p),y=g*t.radius;if(!(b+y<0||b-y>t.width||v+y<0||v-y>t.height)){if(r===e){n.push({z:r,x:s,y:o});return}for(let _=0;_<2;_++)for(let x=0;x<2;x++)i(r+1,s*2+x,o*2+_)}};return i(0,0,0),n}function Pc(t,e){return Math.atan(Math.sinh(Math.PI*(1-2*t/2**e)))*180/Math.PI}function Qh(t,e){const n=t*Math.PI/180;return(1-Math.asinh(Math.tan(n))/Math.PI)/2*e}function Ce(t){return`${t.z}/${t.x}/${t.y}`}function yr(t){const[e,n,i]=t.split("/").map(Number);return{z:e,x:n,y:i}}function Vn(t){return{...t,x:hu(t.x,2**t.z)}}function hu(t,e){return(t%e+e)%e}function je(t,e){return t.id??e}function We(t){return t.visible??!0}function Ze(t){return t.opacity??1}function Ut(t){return t.pickable??!!(t.onHover||t.onClick)}function ly(t,e,n,i,r="circle",s,o="nearest",a){let c=-1,l=1/0;for(let u=0;u<t.length;u+=2){const f=o==="topmost"?t.length-2-u:u;if(s&&!s(f/2))continue;const h=(typeof i=="number"?i:i[f/2]/2+2)*n.dpr,d=[t[f],t[f+1]],p=a?.[f/2];if((n.projectDepth?.(d,p)??0)>1)continue;const[m,g]=n.project(d,p),b=m-e[0],v=g-e[1],y=b*b+v*v,_=r==="square"?Math.max(Math.abs(b),Math.abs(v))<=h:r==="diamond"?Math.abs(b)+Math.abs(v)<=h:y<=h*h;if(_&&o==="topmost")return f/2;_&&y<l&&(c=f/2,l=y)}return c>=0?c:null}class Ye{constructor(){this.resources=[]}add(e){return this.resources.push(e),e}destroy(){for(let e=this.resources.length-1;e>=0;e--)this.resources[e].destroy();this.resources.length=0}}class ao{constructor(e,n,i,r){this.baseColors=i,this.opacity=r,this.states=new Map,this.highlights=new Map,this.offsets=new Uint32Array,this.colors=new Float32Array,this.ids=n===void 0?e.featureIds:zt(e,n)}idAt(e){return this.ids?.[e]??e}hasStableId(e){return this.ids?.includes(e)??!1}visibleAt(e){return this.states.get(this.idAt(e))?.visible!==!1}build(e,n){this.offsets=n,this.colors=new Float32Array(n[n.length-1]*4);for(let i=0;i<n.length-1;i++)this.paint(i);return this.buffer=e.createBuffer({data:this.colors,usage:H.VERTEX|H.COPY_DST}),this.buffer}detach(){this.buffer=void 0}set(e,n,i=!1){if(e.size===0)return;const r=i?this.highlights:this.states,s=this.baseColors.length/4;if(this.ids&&!this.rows){this.rows=new Map;for(let c=0;c<s;c++){const l=this.idAt(c),u=this.rows.get(l);u?u.push(c):this.rows.set(l,[c])}}let o=1/0,a=0;for(const[c,l]of e){let u=this.rows?.get(c);if(!this.rows&&typeof c=="number"&&Number.isInteger(c)&&c>=0&&c<s&&(u=[c]),!!u){if(l===null){if(!r.delete(c))continue}else{const f=l[n];r.set(c,{visible:l.visible,color:Array.isArray(f)?[...f]:f})}if(this.buffer)for(const f of u)this.paint(f),o=Math.min(o,this.offsets[f]),a=Math.max(a,this.offsets[f+1])}}o<a&&this.buffer?.write(this.colors.subarray(o*4,a*4),o*4*Float32Array.BYTES_PER_ELEMENT)}paint(e){const n=this.idAt(e),i=this.states.get(n),r=this.highlights.get(n)?.color??i?.color,[s,o,a,c]=r===void 0?this.baseColors.subarray(e*4,e*4+4):Et(r),l=i?.visible===!1?-1:r===void 0?c:c*this.opacity;for(let u=this.offsets[e]*4;u<this.offsets[e+1]*4;u+=4)this.colors[u]=s,this.colors[u+1]=o,this.colors[u+2]=a,this.colors[u+3]=l}}class uy{constructor(e,n={}){this.resources=new Ye,this.model=null,this.id=je(n,"point-layer"),this.data=e,this.shape=n.shape??"circle",this.positions=On(e),this.elevations=c2(e);const i=Xe(e,n.radius??5);for(let s=0;s<i.length;s++)i[s]=i[s]*2;this.sizes=i;const r=Ze(n);this.offsets=Uint32Array.from({length:e.length+1},(s,o)=>o),this.styles=new ao(e,n.featureId,mn(e,n.fill??"#3873d9",r),r),n.strokeWidth!==void 0&&(this.stroke={widths:Xe(e,n.strokeWidth),styles:new ao(e,n.featureId,mn(e,n.stroke??"#000000",r),r)}),this.visible=We(n),this.pickable=Ut(n),this.onHover=n.onHover,this.onClick=n.onClick}build({device:e,invalidate:n}){if(this.positions.length===0)return;this.resources.destroy(),this.invalidate=n;const i=this.stroke;this.model=this.resources.add(new Ge(e,{id:this.id,vs:Y0,fs:Z0,defines:{...this.elevations&&{POINT_ELEVATION:!0},...i&&{POINT_STROKE:!0},...this.shape==="square"&&{POINT_SQUARE:!0},...this.shape==="diamond"&&{POINT_DIAMOND:!0}},topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"},...this.elevations?[{name:"a_elevation",format:"float32"}]:[],...i?[{name:"a_stroke_width",format:"float32"},{name:"a_stroke_color",format:"float32x4"}]:[]],vertexCount:this.positions.length/2,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_size:this.resources.add(e.createBuffer({data:this.sizes})),a_color:this.resources.add(this.styles.build(e,this.offsets)),...this.elevations&&{a_elevation:this.resources.add(e.createBuffer({data:this.elevations}))},...i&&{a_stroke_width:this.resources.add(e.createBuffer({data:i.widths})),a_stroke_color:this.resources.add(i.styles.build(e,this.offsets))}},parameters:at}))}draw(e,n){const i=this.model;i&&(i.props.uniforms=gt(n),i.draw(e))}pick(e,n){return ly(this.positions,e,n,this.sizes,this.shape,i=>this.styles.visibleAt(i),"topmost",this.elevations)}getFeatureId(e){return this.styles.idAt(e)}hasStableFeatureId(e){return this.styles.hasStableId(e)}setFeatureStates(e){this.styles.set(e,"fill"),this.stroke?.styles.set(e,"stroke"),this.invalidate?.()}setFeatureHighlights(e){this.styles.set(e,"fill",!0),this.stroke?.styles.set(e,"stroke",!0),this.invalidate?.()}destroy(){this.resources.destroy(),this.styles.detach(),this.stroke?.styles.detach(),this.invalidate=void 0,this.model=null}}function ed(t,e,n){const i=n[0]-e[0],r=n[1]-e[1],s=t[0]-e[0],o=t[1]-e[1],a=i*i+r*r,c=a===0?0:Math.max(0,Math.min(1,(s*i+o*r)/a)),l=s-c*i,u=o-c*r;return l*l+u*u}const fy=`
bool crossesWrapCut(vec2 a, vec2 b) {
  if (u_projection != 0.0 || !u_wrap_longitude) return false;
  float center = (u_center_world_x / 512.0 - 0.5) * 360.0;
  return floor((a.x - center) / 360.0 + 0.5) != floor((b.x - center) / 360.0 + 0.5);
}
`;function Nr(t,e){return t.length===2?e.project(t):e.project([t[0],t[1]],t[2])}function co(t,e){return e.projectDepth?t.length===2?e.projectDepth(t):e.projectDepth([t[0],t[1]],t[2]):0}function xi(t,e,n){if(!(n instanceof sn)||!n.wrapLongitude)return!1;const i=(n.centerWorld[0]/512-.5)*360;return Math.round((t[0]-i)/360)!==Math.round((e[0]-i)/360)}const II=`
float cross2(vec2 a, vec2 b) {
  return a.x * b.y - a.y * b.x;
}

vec2 lineJoin(vec2 incoming, vec2 outgoing, vec2 direction, float radius) {
  vec2 normal = vec2(direction.y, -direction.x);
  float incomingLength = length(incoming);
  float outgoingLength = length(outgoing);
  float sharedLength = min(incomingLength, outgoingLength);
  if (sharedLength < 1e-6) return normal * radius;
  vec2 from = incoming / incomingLength;
  vec2 to = outgoing / outgoingLength;
  if (dot(from, to) < -0.999) return normal * radius;
  vec2 tangent = normalize(from + to);
  vec2 miter = vec2(tangent.y, -tangent.x);
  float scale = radius / max(dot(miter, vec2(to.y, -to.x)), 0.25);
  // Keep the join within the neighboring segments, including tightly spaced vertices.
  float limit = 0.5 * sharedLength / max(abs(dot(miter, to)), 1e-6);
  return miter * min(scale, limit);
}
`;function hy(t){const e=t[t.length-1];return t.length>2&&t[0][0]===e[0]&&t[0][1]===e[1]&&(t[0][2]??0)===(e[2]??0)}function dy(t,e){return t!==void 0&&t.width===e.width&&t.height===e.height&&t.dpr===e.dpr&&t.projection===e.projection&&t.wrapLongitude===e.wrapLongitude&&t.centerWorld[0]===e.centerWorld[0]&&(!(t instanceof Ft)||!(e instanceof Ft)||t.mercatorWeight===e.mercatorWeight&&(!t.mercator||!e.mercator||dy(t.mercator,e.mercator)))&&t.viewProjectionMatrix.every((n,i)=>n===e.viewProjectionMatrix[i])}function EI(t,e,n,i){let r=0;for(const[s,o]of t.entries()){const a=n[s];for(const c of o){if(c.length<2)continue;if(!a){r+=(c.length-1)*2;continue}const l=a[0]+a[1];let u=0,f=Nr(c[0],i);for(let h=1;h<c.length;h++){const d=Nr(c[h],i),p=xi(c[h-1],c[h],i)?0:Math.hypot(d[0]-f[0],d[1]-f[1])/i.dpr;e[r++]=u,e[r++]=p,u=(u+p)%l,f=d}}}}function td(t,e,n,i){const r=Math.hypot(...t),s=Math.hypot(...e),o=Math.min(r,s),a=[n[1]*i,-n[0]*i];if(o<1e-6)return a;const c=t[0]/r,l=t[1]/r,u=e[0]/s,f=e[1]/s;if(c*u+l*f<-.999)return a;const h=Math.hypot(c+u,l+f),d=(l+f)/h,p=-(c+u)/h,m=i/Math.max(d*f-p*u,.25),g=.5*o/Math.max(Math.abs(d*u+p*f),1e-6);return[d*Math.min(m,g),p*Math.min(m,g)]}function Sa(t,e,n,i){const r=n[0]-e[0],s=n[1]-e[1],o=i[0]-e[0],a=i[1]-e[1],c=t[0]-e[0],l=t[1]-e[1],u=r*a-s*o;if(Math.abs(u)<1e-6)return;const f=(c*a-l*o)/u,h=(r*l-s*c)/u;if(f>=0&&h>=0&&f+h<=1)return h}function LI(t,e,n,i,r,s="butt",o="miter"){const a=t.map(d=>Nr(d,i)),c=n*i.dpr*.5,l=4*Math.abs(c),u=r?r[0]+r[1]:1,f=hy(t);let h=0;for(let d=0;d<a.length-1;d++){if(xi(t[d],t[d+1],i))continue;const p=a[d],m=a[d+1],g=m[0]-p[0],b=m[1]-p[1],v=Math.hypot(g,b),y=v/i.dpr,_=h;if(h=(h+y)%u,v<1e-6||e[0]<Math.min(p[0],m[0])-l||e[0]>Math.max(p[0],m[0])+l||e[1]<Math.min(p[1],m[1])-l||e[1]>Math.max(p[1],m[1])+l)continue;const x=[g/v,b/v],w=d>0?d-1:f?a.length-2:-1,T=d+2<a.length?d+2:f?1:-1,C=w>=0&&!xi(t[w],t[d],i)?a[w]:p,L=T>=0&&!xi(t[d+1],t[T],i)?a[T]:m,P=[g,b],N=[p[0]-C[0],p[1]-C[1]],O=[L[0]-m[0],L[1]-m[1]],B=td(N,P,x,c),G=td(P,O,x,c),A=N[0]*b-N[1]*g,E=g*O[1]-b*O[0],R=[x[1]*c,-x[0]*c],F=(z,W,J,U)=>{const ae=o!=="miter"&&J*U>0?R:W;return[z[0]+U*ae[0],z[1]+U*ae[1]]},M=F(p,B,A,-1),I=F(p,B,A,1),k=F(m,G,E,-1),j=F(m,G,E,1),ge=Sa(e,M,I,k),Z=ge===void 0?Sa(e,k,j,I):void 0;let oe=ge??(Z===void 0?void 0:1-Z);if(oe===void 0&&s!=="butt")for(const[z,W]of[[p,0],[m,1]]){if(W===0?w>=0:T>=0)continue;const J=e[0]-z[0],U=e[1]-z[1],ae=(J*x[0]+U*x[1])*(W===0?-1:1),le=J*x[1]-U*x[0];ae>=0&&ae<=c&&Math.abs(le)<=c&&(s==="square"||Math.hypot(J,U)<=c)&&(oe=W)}if(oe===void 0&&o!=="miter"&&A!==0){const z=Math.sign(A),W=Math.atan2(-N[0]*z,N[1]*z),J=Math.atan2(-g*z,b*z),U=Math.atan2(Math.sin(J-W),Math.cos(J-W)),ae=F(p,B,A,-z),le=o==="round"?8:1;for(let pe=0;pe<le;pe++){const we=Te=>[p[0]+Math.cos(W+U*Te)*c,p[1]+Math.sin(W+U*Te)*c];Sa(e,ae,we(pe/le),we((pe+1)/le))!==void 0&&(oe=0)}}if(oe!==void 0&&(!r||(_+oe*y)%u<r[0])){const z=co(t[d],i),W=co(t[d+1],i);if(z+(W-z)*oe<=1)return!0}}return!1}function RI(t,e,n,i){if(t.length<2)return!1;let r=Nr(t[0],i),s=co(t[0],i);for(let o=1;o<t.length;o++){const a=Nr(t[o],i),c=co(t[o],i);if((s<=1||c<=1)&&!xi(t[o-1],t[o],i)){if(s>1||c>1){const l=(1-s)/(c-s),u=[r[0]+(a[0]-r[0])*l,r[1]+(a[1]-r[1])*l];if(ed(e,s>1?u:r,c>1?u:a)<=n)return!0}else if(ed(e,r,a)<=n)return!0}r=a,s=c}return!1}const wa=new Float32Array([0,-1,1,-1,0,1,1,-1,1,1,0,1]),PI=`#version 300 es
in vec2 a_start;
in vec2 a_end;
in vec4 a_neighbors;
#ifdef ELEVATED
in vec4 a_elevation;
#endif
in vec2 a_corner;
in vec4 a_color;
in float a_width;
out vec4 v_color;
#ifdef ROUND_CAP
out vec2 v_cap;
#endif
#ifdef DASHED
in vec2 a_dash_distance;
in vec2 a_dash_array;
out float v_distance;
flat out vec2 v_dash_array;
#endif
${Mt}
${II}
${fy}
void main(void) {
  if (crossesWrapCut(a_start, a_end)) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
#ifdef ELEVATED
  vec4 elevation = a_elevation;
#else
  vec4 elevation = vec4(0.0);
#endif
  vec3 start = projectToScreen(a_start, elevation.x);
  vec3 end = projectToScreen(a_end, elevation.y);
  vec2 s = start.xy;
  vec2 e = end.xy;
  vec2 dir = e - s;
  float segmentLength = length(dir);
  vec2 direction = dir / max(segmentLength, 1e-6);
  float radius = a_width * 0.5 * u_dpr;
  vec2 previous = crossesWrapCut(a_neighbors.xy, a_start) ? s : projectToScreen(a_neighbors.xy, elevation.z).xy;
  vec2 next = crossesWrapCut(a_end, a_neighbors.zw) ? e : projectToScreen(a_neighbors.zw, elevation.w).xy;
  float progress = a_corner.x;
  vec2 incoming = progress == 0.0 ? s - previous : dir;
  vec2 outgoing = progress == 0.0 ? dir : next - e;
  vec2 normal = vec2(direction.y, -direction.x) * radius;
  vec2 offset = lineJoin(incoming, outgoing, direction, radius);
#ifdef CUSTOM_JOIN
  if (cross2(incoming, outgoing) * a_corner.y > 0.0) offset = normal;
#endif
  vec2 pos = mix(s, e, progress) + a_corner.y * offset;
#ifdef ROUND_CAP
  v_cap = vec2(0.0);
#endif
#ifdef CUSTOM_CAP
  if (gl_VertexID >= 6 && gl_VertexID < 18) {
    progress = gl_VertexID < 12 ? 0.0 : 1.0;
    bool endpoint = progress == 0.0 ? all(equal(a_neighbors.xy, a_start)) : all(equal(a_neighbors.zw, a_end));
    float extension = endpoint && segmentLength > 1e-6 ? a_corner.x : 0.0;
    pos = mix(s, e, progress) + a_corner.y * normal + (2.0 * progress - 1.0) * extension * direction * radius;
#ifdef ROUND_CAP
    v_cap = vec2(extension, a_corner.y);
#endif
  }
#endif
#ifdef CUSTOM_JOIN
  if (gl_VertexID >= JOIN_START) {
    progress = 0.0;
    pos = s;
    vec2 from = s - previous;
    float side = sign(cross2(from, dir));
    if (side != 0.0) {
      vec2 normalFrom = side * normalize(vec2(from.y, -from.x));
      vec2 normalTo = side * vec2(direction.y, -direction.x);
      float angle = atan(cross2(normalFrom, normalTo), dot(normalFrom, normalTo)) * a_corner.x;
      vec2 arc = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * normalFrom * radius;
      pos += a_corner.y == 0.0 ? -side * lineJoin(from, dir, direction, radius) : arc;
    }
  }
#endif
  float depth = mix(start.z, end.z, progress);
#ifdef ELEVATED
  // Keep high arcs within the globe's near plane while preserving horizon clipping.
  depth = max(depth, -1.0);
#endif
  gl_Position = screenToNdc(vec3(pos, depth));
  v_color = a_color;
#ifdef DASHED
  v_distance = a_dash_distance.x + progress * a_dash_distance.y;
  v_dash_array = a_dash_array;
#endif
}
`,NI=`#version 300 es
precision highp float;
in vec4 v_color;
#ifdef ROUND_CAP
in vec2 v_cap;
#endif
#ifdef DASHED
in float v_distance;
flat in vec2 v_dash_array;
#endif
out vec4 fragColor;
void main(void) {
  if (v_color.a < 0.0) discard;
#ifdef ROUND_CAP
  if (dot(v_cap, v_cap) > 1.0) discard;
#endif
#ifdef DASHED
  if (v_dash_array.x > 0.0 && mod(v_distance, v_dash_array.x + v_dash_array.y) >= v_dash_array.x) discard;
#endif
  fragColor = v_color;
}
`;class Lo{constructor(e,n={},i){this.device=null,this.globe=!1,this.resources=new Ye,this.model=null,this.id=je(n,"line-layer"),this.data=e,this.visible=We(n),this.pickable=Ut(n),this.onHover=n.onHover,this.onClick=n.onClick,this.cap=n.strokeLinecap??"butt",this.join=n.strokeLinejoin??"miter",this.greatCircle=n.curve==="great-circle",this.sourcePaths=i?[]:N0(e).map(s=>s.map(o=>o.filter(([a,c,l=0],u)=>u===0||a!==o[u-1][0]||c!==o[u-1][1]||l!==(o[u-1][2]??0)))),this.elevated=(i??this.sourcePaths).some(s=>s.some(o=>o.some(a=>!!a[2]))),this.paths=i??(this.greatCircle?this.sourcePaths.map(s=>s.map(o=>this.elevated?U0(o,0):D0(o.map(([a,c])=>[a,c])))):this.sourcePaths),this.widths=Xe(e,n.strokeWidth??1);const r=Ze(n);this.styles=new ao(e,n.featureId,mn(e,n.stroke??"#1890ff",r),r),n.strokeDasharray&&(this.dashArrays=zt(e,n.strokeDasharray).map(s=>{if(s==null)return null;const[o,a]=s;return V(o>0&&a>0&&Number.isFinite(o+a),"strokeDasharray requires two positive finite lengths",RangeError),[o,a]}))}build({device:e,viewport:n,invalidate:i}){this.invalidate=i,this.device=e,this.buildModel(e,n.projection==="globe")}buildModel(e,n){this.resources.destroy(),this.styles.detach(),this.model=null,this.dashBuffer=void 0,this.dashViewport=void 0,this.globe=n,this.greatCircle||(this.paths=n?this.sourcePaths.map(p=>p.map(m=>{if(m.length<2)return m;const g=[];for(let b=1;b<m.length;b++){const[v,y,_=0]=m[b-1],[x,w,T=0]=m[b];V0([v,y],[x,w],(C,L)=>{g.push(this.elevated?[C[0],C[1],_+(T-_)*L]:C)})}return g.push(m[m.length-1]),g})):this.sourcePaths);let i=0;for(const p of this.paths)for(const m of p)i+=Math.max(m.length-1,0);if(i===0)return;const r=new Float32Array(i*2),s=new Float32Array(i*2),o=new Float32Array(i*4),a=this.elevated?new Float32Array(i*4):void 0,c=new Float32Array(i),l=new Uint32Array(this.paths.length+1),u=this.dashArrays&&new Float32Array(i*2);this.dashDistances=this.dashArrays&&new Float32Array(i*2);let f=0;for(let p=0;p<this.paths.length;p++){const m=this.widths[p];for(const g of this.paths[p]){const b=hy(g);for(let v=0;v<g.length-1;v++){const y=f*2;r[y]=g[v][0],r[y+1]=g[v][1],s[y]=g[v+1][0],s[y+1]=g[v+1][1];const _=f*4,x=g[v-1]??(b?g[g.length-2]:g[v]),w=g[v+2]??(b?g[1]:g[v+1]);o[_]=x[0],o[_+1]=x[1],o[_+2]=w[0],o[_+3]=w[1],a&&(a[_]=g[v][2]??0,a[_+1]=g[v+1][2]??0,a[_+2]=x[2]??0,a[_+3]=w[2]??0),c[f]=m;const T=this.dashArrays?.[p];T&&u.set(T,y),f++}}l[p+1]=f}this.dashBuffer=this.dashDistances&&this.resources.add(e.createBuffer({data:this.dashDistances,usage:H.VERTEX|H.COPY_DST}));const h=[...wa];this.cap!=="butt"&&h.push(...wa,...wa);const d=h.length/2;if(this.join!=="miter"){const p=this.join==="round"?8:1;for(let m=0;m<p;m++)h.push(0,0,m/p,1,(m+1)/p,1)}this.model=this.resources.add(new Ge(e,{id:this.id,vs:PI,fs:NI,defines:{...a&&{ELEVATED:!0},...this.dashBuffer&&{DASHED:!0},...this.cap!=="butt"&&{CUSTOM_CAP:!0},...this.cap==="round"&&{ROUND_CAP:!0},...this.join!=="miter"&&{CUSTOM_JOIN:!0,JOIN_START:d}},topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_start",stepMode:"instance",format:"float32x2"},{name:"a_end",stepMode:"instance",format:"float32x2"},{name:"a_neighbors",stepMode:"instance",format:"float32x4"},...a?[{name:"a_elevation",stepMode:"instance",format:"float32x4"}]:[],{name:"a_corner",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_width",stepMode:"instance",format:"float32"},...this.dashBuffer?[{name:"a_dash_distance",stepMode:"instance",format:"float32x2"},{name:"a_dash_array",stepMode:"instance",format:"float32x2"}]:[]],vertexCount:h.length/2,instanceCount:i,attributes:{a_start:this.resources.add(e.createBuffer({data:r})),a_end:this.resources.add(e.createBuffer({data:s})),a_neighbors:this.resources.add(e.createBuffer({data:o})),...a&&{a_elevation:this.resources.add(e.createBuffer({data:a}))},a_corner:this.resources.add(e.createBuffer({data:Float32Array.from(h)})),a_color:this.resources.add(this.styles.build(e,l)),a_width:this.resources.add(e.createBuffer({data:c})),...this.dashBuffer&&{a_dash_distance:this.dashBuffer,a_dash_array:this.resources.add(e.createBuffer({data:u}))}},parameters:at}))}draw(e,n){const i=n.projection==="globe";this.device&&!this.greatCircle&&i!==this.globe&&this.buildModel(this.device,i);const r=this.model;if(!r)return;const s=gt(n);if(this.dashArrays&&this.dashDistances&&this.dashBuffer){const o=n;dy(this.dashViewport,o)||(EI(this.paths,this.dashDistances,this.dashArrays,n),this.dashBuffer.write(this.dashDistances),this.dashViewport=o)}r.props.uniforms=s,r.draw(e)}pick(e,n){for(let i=this.paths.length-1;i>=0;i--){if(!this.styles.visibleAt(i)||this.widths[i]<=0)continue;const r=this.dashArrays?.[i]??void 0,s=this.cap!=="butt"||this.join!=="miter",o=((this.widths[i]/2+2)*n.dpr)**2;for(const a of this.paths[i])if(!s&&!r&&RI(a,e,o,n)||(s||r||a.length>2)&&LI(a,e,this.widths[i],n,r,this.cap,this.join))return i}return null}getFeatureId(e){return this.styles.idAt(e)}hasStableFeatureId(e){return this.styles.hasStableId(e)}setFeatureStates(e){this.styles.set(e,"stroke"),this.invalidate?.()}setFeatureHighlights(e){this.styles.set(e,"stroke",!0),this.invalidate?.()}destroy(){this.resources.destroy(),this.device=null,this.styles.detach(),this.model=null,this.invalidate=void 0,this.dashBuffer=void 0,this.dashViewport=void 0}}class BI extends Lo{constructor(e,n={}){const{arcHeight:i=0,arcHeightScale:r,...s}=n,o=r===void 0?void 0:Xe(e,r),a=N0(e).map((c,l)=>c.map(u=>{const f=u.filter(([h,d,p=0],m)=>m===0||h!==u[m-1][0]||d!==u[m-1][1]||p!==(u[m-1][2]??0));return o?y2(f,o[l]):i>0||f.some(h=>h[2])?U0(f,Math.max(0,i)):D0(f.map(([h,d])=>[h,d]))}));super(e,{...s,id:n.id??"arc-layer",curve:"great-circle"},a)}}class du{constructor(e){this.options=e,this.cache=new Map,this.inflight=new Map,this.visible=new Set}setVisible(e){if(this.visible=new Set(e),this.options.cancelInvisibleRequests)for(const[n,i]of this.inflight)this.visible.has(n)||(i.abort(),this.inflight.delete(n));this.evict()}has(e){return this.cache.has(e)}get(e){const n=this.cache.get(e);if(n!==void 0)return this.cache.delete(e),this.cache.set(e,n),n}ensure(e){if(this.cache.has(e)||this.inflight.has(e)||this.inflight.size>=(this.options.maxConcurrentRequests??1/0))return;const n=new AbortController;this.inflight.set(e,n),this.options.load(e,n.signal).then(i=>{n.signal.aborted||(this.cache.delete(e),this.cache.set(e,i),this.evict(),this.options.maxConcurrentRequests===void 0&&this.options.invalidate())}).catch(i=>{n.signal.aborted||i instanceof DOMException&&i.name==="AbortError"||this.options.onError?.(e,i)}).finally(()=>{this.inflight.get(e)===n&&(this.inflight.delete(e),this.options.maxConcurrentRequests!==void 0&&this.options.invalidate())})}clear(){for(const e of this.inflight.values())e.abort();this.inflight.clear(),this.cache.clear(),this.visible.clear()}evict(){for(;this.cache.size>this.options.maxCacheSize;){const e=[...this.cache.keys()].find(n=>!this.visible.has(n));if(!e)return;this.cache.delete(e)}}}const py=new cn(2,new Le("xy",new kr)),my=new Ht(new Le("coords",py)),gy=new cn(3,new Le("xyz",new kr)),yy=new Ht(new Le("coords",gy)),OI=new Ht(new Le("paths",yy)),by=new Ht(new Le("paths",my)),FI=new Ht(new Le("rings",by));function DI(t){switch(t){case"Point":return py;case"LineString":return my;case"MultiLineString":case"Polygon":return by;case"MultiPolygon":return FI;default:V(!1,`Unsupported GeoJSON geometry: ${t}`)}}function Si(t){V(t?.type==="FeatureCollection"&&Array.isArray(t.features),"Expected a GeoJSON FeatureCollection: { type: 'FeatureCollection', features }",TypeError);const e=t.features.flatMap((c,l)=>{const{geometry:u}=c;return V(u.coordinates!==null,`features[${l}].geometry.coordinates must not be null`,TypeError),u.type==="MultiPoint"?u.coordinates.map(f=>({...c,geometry:{type:"Point",coordinates:f}})):[c]});if(e.length===0)return{arrow:Dh({}),length:0};let n=e[0].geometry.type;for(const c of e){const l=c.geometry.type;l===n||`Multi${l}`===n||(V(l===`Multi${n}`,`Cannot mix ${n} and ${l} geometries in one FeatureCollection`),n=l)}const i=e.map(({geometry:c})=>c.type===n?c.coordinates:[c.coordinates]);let r=DI(n);if(n==="Point"&&i.some(c=>c.length===3)){r=gy;for(const[c,[l,u,f=0]]of i.entries())i[c]=[l,u,f]}else if(n==="LineString"||n==="MultiLineString"){const c=n==="LineString"?i.map(l=>[l]):i;if(c.some(l=>l.some(u=>u.some(f=>f.length===3)))){r=n==="LineString"?yy:OI;for(const[l,u]of c.entries()){const f=u.map(h=>h.map(([d,p,m=0])=>[d,p,m]));i[l]=n==="LineString"?f[0]:f}}}const s=M0(i,r),o=Dh({geometry:s,properties:e.map(c=>c.properties??{})}),a=e.some(({id:c})=>c!==void 0)?e.map(({id:c})=>c):void 0;return{arrow:o,geometryColumn:"geometry",length:o.numRows,...a&&{featureIds:a}}}const UI=async t=>{const e=typeof t=="string"?await(await fetch(t)).text():new TextDecoder().decode(t);return Si(JSON.parse(e))};function VI(t){return typeof t=="object"&&t!==null&&"arrow"in t&&"length"in t}async function bt(t){return VI(t)?t:typeof t=="string"||t instanceof Uint8Array?UI(t):Si(t)}function Nc(t,e,n,i){return[t[0]*e+t[4]*n+t[8]*i+t[12],t[1]*e+t[5]*n+t[9]*i+t[13],t[2]*e+t[6]*n+t[10]*i+t[14],t[3]*e+t[7]*n+t[11]*i+t[15]]}function nd(t,e,n,i,r){const[s,o]=ft([e[0],Math.max(-85.05112878,Math.min(85.05112878,e[1]))]),a=t.wrapLongitude===!1?0:Math.floor((s-t.centerWorld[0])/512+.5),c=t.unitsPerMeter;return Nc(t.viewProjectionMatrix,s-a*512+i*c,o+r*c,n*c)}function vy(t,e,n,i=0,r=0){if(!(t instanceof Ft)){if(t.projection==="cartesian"){const T=t.unitsPerMeter;return Nc(t.viewProjectionMatrix,e[0]+i*T,e[1]+r*T,n*T)}return nd(t,e,n,i,r)}const[s,o,a]=Cn(e),c=e[0]*Math.PI/180,l=Math.sin(c),u=Math.cos(c),f=t.unitsPerMeter,h=1+n*f,d=Nc(t.viewProjectionMatrix,s*h-(l*i+a*u*r)*f,o*h+(u*i-a*l*r)*f,a*h+(s*u+o*l)*r*f),{mercator:p,mercatorWeight:m}=t;if(!p||m===0)return d;const[g,b,v,y]=nd(p,e,n,i,r),_=Math.max(1e-6,y),x=1+(_-1)*m,w=d[2]>1?d[2]:d[2]+(v/_-d[2])*m;return[(d[0]+(g/_-d[0])*m)*x,(d[1]+(b/_-d[1])*m)*x,w*x,x]}function _y(t,e){return[2*t[0]/e.width-1,1-2*t[1]/e.height]}function xy(t,e,[n,i]){const r=t[e+3],s=t[e+7],o=t[e+11],a=t[e]-n*r,c=t[e+1]-i*r,l=t[e+4]-n*s,u=t[e+5]-i*s,f=t[e+8]-n*o,h=t[e+9]-i*o,d=l*h-u*f,p=f*c-h*a,m=a*u-c*l;if((d<0||p<0||m<0)&&(d>0||p>0||m>0))return 1/0;const g=d*r+p*s+m*o;if(g*(d+p+m)<=0)return 1/0;const b=(d*t[e+2]+p*t[e+6]+m*t[e+10])/g;return Math.abs(b)<=1?b:1/0}const kI=`#version 300 es
in vec3 a_pos;
in vec4 a_color;
in float a_shade;
out vec4 v_color;
${Mt}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, a_pos.z);
  v_color = vec4(a_color.rgb * a_shade, a_color.a);
}
`,$I=`#version 300 es
precision highp float;
in vec4 v_color;
#ifdef PATTERN
uniform sampler2D u_pattern;
uniform vec2 u_pattern_size;
uniform vec2 u_pattern_viewport;
#endif
out vec4 fragColor;
void main(void) {
  if (v_color.a < 0.0) discard;
#ifdef PATTERN
  vec2 pixel = vec2(gl_FragCoord.x, u_pattern_viewport.x - gl_FragCoord.y);
  fragColor = v_color * texture(u_pattern, pixel / (u_pattern_size * u_pattern_viewport.y));
#else
  fragColor = v_color;
#endif
}
`;class Sy{constructor(e,n={}){this.resources=new Ye,this.device=null,this.globe=!1,this.model=null,this.id=je(n,"polygon-layer"),this.data=e,this.visible=We(n),this.pickable=Ut(n),this.onHover=n.onHover,this.onClick=n.onClick,this.polygons=O0(e),this.extruded=n.extruded??n.elevation!==void 0;const i=Ze(n);if(this.patternUrl=this.extruded?void 0:n.fillPatternUrl,this.patternSize=n.fillPatternSize,this.styles=new ao(e,n.featureId,mn(e,n.fill??(this.patternUrl?"#ffffff":"#1890ff"),i),i),this.elevations=Xe(e,n.elevation??0),!this.extruded&&n.strokeWidth!==void 0){const r=Xe(e,n.strokeWidth),s=zt(e,n.stroke??"#000000"),o=Si({type:"FeatureCollection",features:this.polygons.map((a,c)=>({id:this.styles.idAt(c),geometry:{type:"MultiLineString",coordinates:a.flat()}}))});this.outline=new Lo(o,{id:this.id+"-outline",opacity:i,strokeWidth:(a,c)=>r[c],stroke:(a,c)=>s[c]})}}build(e,n){const{device:i,viewport:r,invalidate:s}=e;if(this.device=i,this.invalidate=s,this.patternUrl&&this.data.length>0)return Zn(this.patternUrl,n).then(o=>{n?.throwIfAborted(),this.pattern?.destroy(),this.pattern=i.createTexture({id:this.id+"-pattern",data:o,width:o.width,height:o.height,sampler:{addressModeU:"repeat",addressModeV:"repeat",magFilter:"linear",minFilter:"linear"}}),this.patternSize??=[o.width,o.height],this.buildModel(i,r.projection==="globe"),this.outline?.build(e)});this.buildModel(i,r.projection==="globe"),this.outline?.build(e)}buildModel(e,n){this.resources.destroy(),this.styles.detach(),this.model=null,this.globe=n;const i=q0(this.polygons,this.elevations,this.extruded,n);if(this.mesh=this.extruded?{positions:i.positions,featureIndexes:i.featureIndexes}:void 0,this.projectedMesh=void 0,i.positions.length===0)return;const r=new Uint32Array(this.data.length+1);for(const s of i.featureIndexes)r[s+1]++;for(let s=1;s<r.length;s++)r[s]+=r[s-1];this.model=this.resources.add(new Ge(e,{id:this.id,vs:kI,fs:$I,defines:this.pattern?{PATTERN:!0}:{},...this.pattern&&{bindings:{u_pattern:this.pattern}},topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"},{name:"a_color",stepMode:"vertex",format:"float32x4"},{name:"a_shade",stepMode:"vertex",format:"float32"}],vertexCount:i.positions.length/3,attributes:{a_pos:this.resources.add(e.createBuffer({data:i.positions})),a_color:this.resources.add(this.styles.build(e,r)),a_shade:this.resources.add(e.createBuffer({data:i.shades}))},parameters:{...at,depthWriteEnabled:this.extruded,depthCompare:"less-equal"}}))}draw(e,n){const i=n.projection==="globe";this.device&&i!==this.globe&&this.buildModel(this.device,i);const r=this.model;r&&(r.props.uniforms={...gt(n),...this.pattern&&{u_pattern_size:this.patternSize,u_pattern_viewport:[n.height,n.dpr]}},r.draw(e),this.outline?.draw(e,n))}pick(e,n){const i=this.pickDepth(e,n);if(i!==void 0)return i?.featureIndex??null;const r=this.outline?.pick(e,n);if(r!=null)return r;for(let s=this.polygons.length-1;s>=0;s--){if(!this.styles.visibleAt(s))continue;let o=!1;for(const a of this.polygons[s])cu(a,e,n)&&(o=!o);if(o)return s}return null}pickDepth(e,n){if(!this.mesh||!("viewProjectionMatrix"in n))return;const{positions:i,featureIndexes:r}=this.mesh;if(this.projectedMesh?.viewport!==n){const l=new Float64Array(r.length*4);for(let u=0;u<r.length;u++){const f=u*3;l.set(vy(n,[i[f],i[f+1]],i[f+2]),u*4)}this.projectedMesh={viewport:n,vertices:l}}const{vertices:s}=this.projectedMesh,o=_y(e,n);let a=null,c=1/0;for(let l=r.length-3;l>=0;l-=3){const u=r[l];if(!this.styles.visibleAt(u))continue;const f=xy(s,l*4,o);f<c&&(c=f,a=u)}return a===null?null:{featureIndex:a,depth:c}}getFeatureId(e){return this.styles.idAt(e)}hasStableFeatureId(e){return this.styles.hasStableId(e)}setFeatureStates(e){this.styles.set(e,"fill"),this.outline?.setFeatureStates(e),this.invalidate?.()}setFeatureHighlights(e){this.styles.set(e,"fill",!0),this.outline?.setFeatureHighlights(e),this.invalidate?.()}destroy(){this.outline?.destroy(),this.resources.destroy(),this.pattern?.destroy(),this.pattern=void 0,this.styles.detach(),this.device=null,this.invalidate=void 0,this.model=null,this.mesh=void 0,this.projectedMesh=void 0}}const GI=["#0000ff00","#0000ff","#00ffff","#00ff00","#ffff00","#ff0000"];function zI(t){V(t.length>=2,"heatmap.colorRamp requires at least two colors");const e=t.map(r=>Et(r)),n=e.map((r,s)=>`const vec4 RAMP_${s} = vec4(${r.map(o=>o.toFixed(4)).join(", ")});`).join(`
`),i=e.slice(1).map((r,s)=>`c = mix(c, RAMP_${s+1}, clamp(s - ${s}.0, 0.0, 1.0));`).join(`
  `);return`#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_density;
uniform float u_opacity;
uniform vec2 u_viewport;
uniform float u_globe_radius;
out vec4 fragColor;
${n}
void main(void) {
  if (u_globe_radius > 0.0 && distance(gl_FragCoord.xy, u_viewport * 0.5) > u_globe_radius) discard;
  float density = texture(u_density, v_uv).r;
  if (density <= 0.0) discard;
  float s = clamp(density, 0.0, 1.0) * ${e.length-1}.0;
  vec4 c = RAMP_0;
  ${i}
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`}const HI=`#version 300 es
in vec2 a_pos;
in float a_weight;
uniform float u_radius;
out float v_weight;
${Mt}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  gl_PointSize = u_radius * u_dpr * 2.0;
  v_weight = a_weight;
}
`,jI=`#version 300 es
precision highp float;
uniform float u_intensity;
in float v_weight;
out vec4 fragColor;
void main(void) {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float f = 1.0 - d;
  fragColor = vec4(f * f * u_intensity * v_weight, 0.0, 0.0, 1.0);
}
`,WI=`#version 300 es
out vec2 v_uv;
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  v_uv = (pos + 1.0) * 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;class KI{constructor(e,n={}){this.pickable=!1,this.splatResources=new Ye,this.targetResources=new Ye,this.device=null,this.fbo=null,this.splatModel=null,this.colorizeModel=null,this.id=je(n,"heatmap-layer"),this.data=e,this.positions=On(e),this.weights=Xe(e,n.weight??1),this.radius=n.radiusPixels??30,this.intensity=n.intensity??.05,this.opacity=Ze(n),this.visible=We(n),this.colorizeFragment=zI(n.colorRamp??GI)}build({device:e}){this.splatResources.destroy(),this.targetResources.destroy(),this.fbo=null,this.colorizeModel=null,this.device=e,this.positions.length!==0&&(this.splatModel=this.splatResources.add(new Ge(e,{id:`${this.id}-splat`,vs:HI,fs:jI,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_weight",stepMode:"vertex",format:"float32"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.splatResources.add(e.createBuffer({data:this.positions})),a_weight:this.splatResources.add(e.createBuffer({data:this.weights}))},parameters:{blend:!0,blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"}})))}draw(e,n){const i=this.device,r=this.splatModel;if(!i||!r)return;const s=n;(!this.fbo||this.fbo.width!==s.width||this.fbo.height!==s.height)&&this.rebuildTargets(i,s.width,s.height);const o=i.beginRenderPass({framebuffer:this.fbo,clearColor:[0,0,0,0]});r.props.uniforms={...gt(s),u_radius:this.radius,u_intensity:this.intensity},r.draw(o),o.end();const a=this.colorizeModel;a.props.uniforms={u_opacity:this.opacity,u_viewport:[s.width,s.height],u_globe_radius:s instanceof Ft?s.radius:0},a.draw(e)}pick(){return null}rebuildTargets(e,n,i){this.targetResources.destroy(),this.fbo=this.targetResources.add(e.createFramebuffer({width:n,height:i,colorAttachments:["rgba8unorm"]})),this.colorizeModel=this.targetResources.add(new Ge(e,{id:`${this.id}-colorize`,vs:WI,fs:this.colorizeFragment,topology:"triangle-list",vertexCount:3,bindings:{u_density:this.fbo.colorAttachments[0]},parameters:at}))}destroy(){this.targetResources.destroy(),this.colorizeModel=null,this.splatResources.destroy(),this.splatModel=null,this.fbo=null,this.device=null}}function qI(t,e,n){const i=[...new Set(Array.from({length:e.length},(u,f)=>t[f*2]))].sort((u,f)=>u-f),r=[...new Set(Array.from({length:n.length},(u,f)=>t[f*2+1]))].sort((u,f)=>u-f),s=new Map(i.map((u,f)=>[u,f])),o=new Map(r.map((u,f)=>[u,f])),a=new Float32Array(i.length*r.length).fill(Number.NaN),c=new Float32Array(a.length).fill(Number.NaN);for(let u=0;u<e.length;u++){const f=s.get(t[u*2]),h=o.get(t[u*2+1]);a[h*i.length+f]=e[u],c[h*i.length+f]=n[u]}let l=!1;for(let u=0;u<r.length-1&&!l;u++)for(let f=0;f<i.length-1;f++)if([u*i.length+f,u*i.length+f+1,(u+1)*i.length+f,(u+1)*i.length+f+1].every(d=>Number.isFinite(a[d])&&Number.isFinite(c[d]))){l=!0;break}return V(l,"Wind layer requires at least one complete 2x2 grid cell"),{units:"m/s",west:i[0],south:r[0],east:i[i.length-1],north:r[r.length-1],columns:i.length,rows:r.length,longitudes:i,latitudes:r,u:a,v:c}}function lo(t,e,n){if(e<t.west||e>t.east||n<t.south||n>t.north)return null;const i=id(t.longitudes,e),r=id(t.latitudes,n);if(!i||!r)return null;const[s,o]=i,[a,c]=r,l=[a*t.columns+s,a*t.columns+s+1,(a+1)*t.columns+s,(a+1)*t.columns+s+1];if(l.some(f=>!Number.isFinite(t.u[f])||!Number.isFinite(t.v[f])))return null;const u=f=>{const h=f[l[0]]*(1-o)+f[l[1]]*o,d=f[l[2]]*(1-o)+f[l[3]]*o;return h*(1-c)+d*c};return[u(t.u),u(t.v)]}function Bc(t,e,n,i){const r=gv([t,e],[n,i]);return[r[0],r[1]]}function XI(t,e,n,i,r){const s=lo(t,e,n);if(!s)return null;const o=Bc(e,n,s[0]*i*r*.5,s[1]*i*r*.5),a=lo(t,o[0],o[1]);return a?Bc(e,n,a[0]*i*r,a[1]*i*r):null}function id(t,e){if(t.length<2||e<t[0]||e>t[t.length-1])return null;let n=0,i=t.length-1;for(;n+1<i;){const s=n+i>>1;t[s]<=e?n=s:i=s}const r=t[n+1]-t[n];return[n,r===0?0:(e-t[n])/r]}function Ma(t,e){const n=Math.sin((t+1)*(12.9898+e*17.23))*43758.5453;return n-Math.floor(n)}const YI=`#version 300 es
in vec2 a_pos;
in vec2 a_velocity;
in float a_size;
in vec4 a_color;
in float a_opacity;
uniform float u_trail_length;
out vec4 v_color;
out vec2 v_direction;
out float v_sprite_size;
out float v_width;
out float v_trail_length;
${Mt}
void main(void) {
  float speed = length(a_velocity);
  vec3 screen = projectToScreen(a_pos);
  vec2 direction = vec2(0.0);
  if (speed > 0.0) {
    vec2 next = projectToScreen(a_pos + a_velocity / speed * 0.01).xy;
    vec2 delta = next - screen.xy;
    direction = delta / max(length(delta), 1e-6);
  }
  float trailLength = u_trail_length * u_dpr;
  float width = a_size * u_dpr;
  float spriteSize = max(trailLength, width);
  screen.xy -= direction * trailLength * 0.5;
  gl_Position = screenToNdc(screen);
  gl_PointSize = speed > 0.0 ? spriteSize : 0.0;
  v_color = vec4(a_color.rgb, a_color.a * a_opacity);
  v_direction = direction;
  v_sprite_size = spriteSize;
  v_width = width;
  v_trail_length = trailLength;
}
`,ZI=`#version 300 es
precision highp float;
in vec4 v_color;
in vec2 v_direction;
in float v_sprite_size;
in float v_width;
in float v_trail_length;
out vec4 fragColor;
void main(void) {
  // WebGL gl_PointCoord 与屏幕坐标同为 y 向下，不再额外翻转。
  vec2 p = (gl_PointCoord - 0.5) * v_sprite_size;
  float along = dot(p, v_direction);
  float across = abs(dot(p, vec2(-v_direction.y, v_direction.x)));
  float halfLength = v_trail_length * 0.5;
  float halfWidth = v_width * 0.5;
  if (abs(along) > halfLength || across > halfWidth) discard;
  float tail = smoothstep(-halfLength, halfLength, along);
  float edge = 1.0 - smoothstep(halfWidth * 0.35, halfWidth, across);
  fragColor = vec4(v_color.rgb, v_color.a * tail * edge);
}
`;class JI{constructor(e,n={}){this.pickable=!1,this.seedIndex=0,this.lastFrame=0,this.resources=new Ye,this.positionBuffer=null,this.velocityBuffer=null,this.opacityBuffer=null,this.model=null,this.invalidate=()=>{},this.id=je(n,"wind-layer"),this.data=e,this.visible=We(n);const i=On(e),r=Xe(e,n.u??{field:"u",fallback:0}),s=Xe(e,n.v??{field:"v",fallback:0}),o=Xe(e,n.strokeWidth??2),a=mn(e,n.stroke??"#47a3ff",Ze(n));this.field=e.length===0?null:qI(i,r,s);const c=this.field?n.particleCount??1200:0;if(this.positions=new Float32Array(c*2),this.velocities=new Float32Array(c*2),this.sizes=new Float32Array(c),this.colors=new Float32Array(c*4),this.opacities=new Float32Array(c),this.ages=new Float32Array(c),this.maxAges=new Float32Array(c),this.speedFactor=n.speedFactor??1e4,this.trailLength=n.trailLengthPixels??12,!!this.field)for(let l=0;l<c;l++){const u=l%e.length;this.sizes[l]=o[u],this.colors.set(a.subarray(u*4,u*4+4),l*4),this.maxAges[l]=4+Ma(l,3)*8,this.seedParticle(l,this.field)}}build({device:e,invalidate:n}){this.field&&(this.invalidate=n,this.resources.destroy(),this.positionBuffer=this.resources.add(e.createBuffer({data:this.positions,usage:H.VERTEX|H.COPY_DST})),this.velocityBuffer=this.resources.add(e.createBuffer({data:this.velocities,usage:H.VERTEX|H.COPY_DST})),this.opacityBuffer=this.resources.add(e.createBuffer({data:this.opacities,usage:H.VERTEX|H.COPY_DST})),this.model=this.resources.add(new Ge(e,{id:this.id,vs:YI,fs:ZI,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_velocity",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"},{name:"a_opacity",stepMode:"vertex",format:"float32"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.positionBuffer,a_velocity:this.velocityBuffer,a_size:this.resources.add(e.createBuffer({data:this.sizes})),a_color:this.resources.add(e.createBuffer({data:this.colors})),a_opacity:this.opacityBuffer},parameters:at})))}draw(e,n){const i=this.model;!i||!this.field||(this.advance(performance.now(),this.field),i.props.uniforms={...gt(n),u_trail_length:this.trailLength},i.draw(e),this.invalidate())}pick(){return null}destroy(){this.resources.destroy(),this.model=null,this.positionBuffer=null,this.velocityBuffer=null,this.opacityBuffer=null,this.invalidate=()=>{}}advance(e,n){if(this.lastFrame===0){this.lastFrame=e;return}const i=Math.min((e-this.lastFrame)/1e3,.05);this.lastFrame=e;for(let r=0;r<this.positions.length/2;r++){if(this.ages[r]<0){this.ages[r]-=i,this.opacities[r]=Math.max(0,1+this.ages[r]/.8),this.ages[r]<=-.8&&this.seedParticle(r,n);continue}const s=r*2,o=lo(n,this.positions[s],this.positions[s+1]);if(!o||Math.hypot(o[0],o[1])<.01){this.startFadeOut(r);continue}const a=XI(n,this.positions[s],this.positions[s+1],i,this.speedFactor);if(!a){this.startFadeOut(r);continue}this.velocities[s]=a[0]-this.positions[s],this.velocities[s+1]=a[1]-this.positions[s+1],this.positions[s]=a[0],this.positions[s+1]=a[1],this.ages[r]+=i,this.opacities[r]=Math.max(0,Math.min(this.ages[r]/.3,(this.maxAges[r]-this.ages[r])/.8)),this.ages[r]>=this.maxAges[r]&&this.seedParticle(r,n)}this.positionBuffer?.write(this.positions),this.velocityBuffer?.write(this.velocities),this.opacityBuffer?.write(this.opacities)}seedParticle(e,n){const i=e*2,r=this.seedIndex++;this.positions[i]=n.west+(n.east-n.west)*Ma(r,1),this.positions[i+1]=n.south+(n.north-n.south)*Ma(r,2);const s=lo(n,this.positions[i],this.positions[i+1]),o=s?Bc(this.positions[i],this.positions[i+1],s[0],s[1]):null;this.velocities[i]=o?o[0]-this.positions[i]:0,this.velocities[i+1]=o?o[1]-this.positions[i+1]:0,this.ages[e]=0,this.opacities[e]=0}startFadeOut(e){this.ages[e]=Math.min(-1e-6,(this.opacities[e]-1)*.8)}}const QI=`#version 300 es
in vec2 a_pos;
in vec4 a_color;
out vec4 v_color;
${Mt}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  v_color = a_color;
}
`,eE=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;class wy{constructor(e,n,i,r){this.device=null,this.globe=!1,this.resources=new Ye,this.model=null,this.id=je(n,i),this.data=e,this.visible=We(n),this.pickable=Ut(n),this.onHover=n.onHover,this.onClick=n.onClick,this.cells=G2(On(e),Xe(e,n.weight??1),r.key,r.ring),this.colors=ru(s=>this.cells[s].stats,this.cells.length,n.fill??"#1890ff",Ze(n))}build({device:e,viewport:n}){this.device=e,this.buildModel(e,n.projection==="globe")}buildModel(e,n){this.resources.destroy(),this.model=null,this.globe=n;const{positions:i,vertColors:r}=z2(this.cells,this.colors,n);i.length!==0&&(this.model=this.resources.add(new Ge(e,{id:this.id,vs:QI,fs:eE,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:i.length/2,attributes:{a_pos:this.resources.add(e.createBuffer({data:i})),a_color:this.resources.add(e.createBuffer({data:r}))},parameters:at})))}draw(e,n){const i=n.projection==="globe";this.device&&i!==this.globe&&this.buildModel(this.device,i);const r=this.model;r&&(r.props.uniforms=gt(n),r.draw(e))}pick(e,n){return H2(this.cells,e,n)}getFeatureProperties(e){return this.cells[e].stats}destroy(){this.resources.destroy(),this.device=null,this.model=null}}class tE extends wy{constructor(e,n={}){const i=n.cellSizeMeters??5e4;super(e,n,"grid-layer",{key:(r,s)=>`${Math.floor(r/i)}:${Math.floor(s/i)}`,ring:r=>{const[s,o]=r.split(":").map(Number),a=s*i,c=o*i,l=(s+1)*i,u=(o+1)*i;return[[a,c],[l,c],[l,u],[a,u]]}})}}function nE(t,e,n){const i=(Math.sqrt(3)/3*t-e/3)/n,r=2/3*e/n,s=i,o=r,a=-s-o;let c=Math.round(s);const l=Math.round(a);let u=Math.round(o);const f=Math.abs(c-s),h=Math.abs(l-a),d=Math.abs(u-o);return f>h&&f>d?c=-l-u:d>=h&&(u=-c-l),`${c}:${u}`}function iE(t,e){const[n,i]=t.split(":").map(Number);return[e*Math.sqrt(3)*(n+i/2),e*1.5*i]}function rE(t,e,n){const i=[];for(let r=0;r<6;r++){const s=Math.PI/6+Math.PI/3*r;i.push([t+n*Math.cos(s),e+n*Math.sin(s)])}return i}class sE extends wy{constructor(e,n={}){const i=n.radiusMeters??5e4;super(e,n,"hexagon-layer",{key:(r,s)=>nE(r,s,i),ring:r=>{const[s,o]=iE(r,i);return rE(s,o,i)}})}}const rd=[Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array],Ta=1,rr=8,Be=new Uint32Array(96);class pu{static from(e){if(!e||e.byteLength===void 0||e.buffer)throw new Error("Data must be an instance of ArrayBuffer or SharedArrayBuffer.");const[n,i]=new Uint8Array(e,0,2);if(n!==219)throw new Error("Data does not appear to be in a KDBush format.");const r=i>>4;if(r!==Ta)throw new Error(`Got v${r} data when expected v${Ta}.`);const s=rd[i&15];if(!s)throw new Error("Unrecognized array type.");const[o]=new Uint16Array(e,2,1),[a]=new Uint32Array(e,4,1);return new pu(a,o,s,void 0,e)}constructor(e,n=64,i=Float64Array,r=ArrayBuffer,s){if(isNaN(e)||e<0)throw new Error(`Unexpected numItems value: ${e}.`);this.numItems=+e,this.nodeSize=Math.min(Math.max(+n,2),65535),this.ArrayType=i,this.IndexArrayType=e<65536?Uint16Array:Uint32Array;const o=rd.indexOf(this.ArrayType),a=e*2*this.ArrayType.BYTES_PER_ELEMENT,c=e*this.IndexArrayType.BYTES_PER_ELEMENT,l=(8-c%8)%8;if(o<0)throw new Error(`Unexpected typed array class: ${i}.`);if(s)this.data=s,this.ids=new this.IndexArrayType(s,rr,e),this.coords=new i(s,rr+c+l,e*2),this._pos=e*2,this._finished=!0;else{const u=this.data=new r(rr+a+c+l);this.ids=new this.IndexArrayType(u,rr,e),this.coords=new i(u,rr+c+l,e*2),this._pos=0,this._finished=!1,new Uint8Array(u,0,2).set([219,(Ta<<4)+o]),new Uint16Array(u,2,1)[0]=n,new Uint32Array(u,4,1)[0]=e}}add(e,n){const i=this._pos>>1;return this.ids[i]=i,this.coords[this._pos++]=e,this.coords[this._pos++]=n,i}finish(){const e=this._pos>>1;if(e!==this.numItems)throw new Error(`Added ${e} items when expected ${this.numItems}.`);return Oc(this.ids,this.coords,this.nodeSize,0,this.numItems-1,0),this._finished=!0,this}range(e,n,i,r){if(!this._finished)throw new Error("Data not yet indexed - call index.finish().");const{ids:s,coords:o,nodeSize:a}=this;Be[0]=0,Be[1]=s.length-1,Be[2]=0;let c=3;const l=[];for(;c>0;){const u=Be[--c],f=Be[--c],h=Be[--c];if(f-h<=a){for(let g=h;g<=f;g++){const b=o[2*g],v=o[2*g+1];b>=e&&b<=i&&v>=n&&v<=r&&l.push(s[g])}continue}const d=h+f>>1,p=o[2*d],m=o[2*d+1];p>=e&&p<=i&&m>=n&&m<=r&&l.push(s[d]),(u===0?e<=p:n<=m)&&(Be[c++]=h,Be[c++]=d-1,Be[c++]=1-u),(u===0?i>=p:r>=m)&&(Be[c++]=d+1,Be[c++]=f,Be[c++]=1-u)}return l}within(e,n,i){const r=[];return this.withinInto(e,n,i,r),r}withinInto(e,n,i,r){if(!this._finished)throw new Error("Data not yet indexed - call index.finish().");const{ids:s,coords:o,nodeSize:a}=this;Be[0]=0,Be[1]=s.length-1,Be[2]=0;let c=3,l=0;const u=i*i;for(;c>0;){const f=Be[--c],h=Be[--c],d=Be[--c];if(h-d<=a){for(let b=d;b<=h;b++)sd(o[2*b],o[2*b+1],e,n)<=u&&(r[l++]=s[b]);continue}const p=d+h>>1,m=o[2*p],g=o[2*p+1];sd(m,g,e,n)<=u&&(r[l++]=s[p]),(f===0?e-i<=m:n-i<=g)&&(Be[c++]=d,Be[c++]=p-1,Be[c++]=1-f),(f===0?e+i>=m:n+i>=g)&&(Be[c++]=p+1,Be[c++]=h,Be[c++]=1-f)}return l}}function Oc(t,e,n,i,r,s){if(r-i<=n)return;const o=i+r>>1;My(t,e,o,i,r,s),Oc(t,e,n,i,o-1,1-s),Oc(t,e,n,o+1,r,1-s)}function My(t,e,n,i,r,s){for(;r>i;){if(r-i>600){const l=r-i+1,u=n-i+1,f=Math.log(l),h=.5*Math.exp(2*f/3),d=.5*Math.sqrt(f*h*(l-h)/l)*(u-l/2<0?-1:1),p=Math.max(i,Math.floor(n-u*h/l+d)),m=Math.min(r,Math.floor(n+(l-u)*h/l+d));My(t,e,n,p,m,s)}const o=e[2*n+s];let a=i,c=r;for(sr(t,e,i,n),e[2*r+s]>o&&sr(t,e,i,r);a<c;){for(sr(t,e,a,c),a++,c--;e[2*a+s]<o;)a++;for(;e[2*c+s]>o;)c--}e[2*i+s]===o?sr(t,e,i,c):(c++,sr(t,e,c,r)),c<=n&&(i=c+1),n<=c&&(r=c-1)}}function sr(t,e,n,i){Aa(t,n,i),Aa(e,2*n,2*i),Aa(e,2*n+1,2*i+1)}function Aa(t,e,n){const i=t[e];t[e]=t[n],t[n]=i}function sd(t,e,n,i){const r=t-n,s=e-i;return r*r+s*s}const oE={minZoom:0,maxZoom:16,minPoints:2,radius:40,extent:512,nodeSize:64,log:!1,generateId:!1,reduce:null,map:t=>t},uo=1073741824,aE=1/uo,vt=t=>(t-.5)*uo,Ms=t=>t*aE+.5,ln=2,kn=3,or=4,un=5,Fc=6;class cE{constructor(e){const n=this.options=Object.assign(Object.create(oE),e);n.maxZoom=Math.min(n.maxZoom,30),n.minZoom=Math.min(n.minZoom,n.maxZoom),this.trees=new Array(n.maxZoom+1),this.stride=n.reduce?7:6,this.clusterProps=[]}load(e){const{log:n,minZoom:i,maxZoom:r}=this.options;n&&console.time("total time");const s=r+1,o=`z${s}: ${e.length} points`;n&&console.time(o);const a=this.stride;let c=e.length;for(const v of e){const y=v.geometry;y&&y.type==="MultiPoint"&&(c+=y.coordinates.length-1)}this.numPoints=c;const l=this.props=new Array(c),u=this.coords=new Float64Array(c*2);let f=null;const h=new Int32Array(c*a);let d=0,p=0;for(const v of e){const y=v.geometry;if(!y){p++;continue}const _=y.coordinates,x=y.type==="MultiPoint";for(let w=0,T=x?_.length:1;w<T;w++,p++){const[C,L]=x?_[w]:_,P=Ca(C),N=Ia(L);u[2*p]=P,u[2*p+1]=N,h[d]=vt(P),h[d+1]=vt(N),h[d+ln]=s,h[d+kn]=p,h[d+or]=-1,h[d+un]=1,l[p]=v.properties,v.id!==void 0&&(f||(f=new Array(c)),f[p]=v.id),d+=a}}this.ids=f;let m=d===h.length?h:h.subarray(0,d),g=d/a;this.trees[r+1]=this._createTree(m,g),n&&console.timeEnd(o);let b=null;for(let v=r;v>=i;v--){const y=performance.now(),_=b||new Int32Array(g*a);b=null;const x=this._cluster(m,g,v,_);x===g?(this.trees[v]=this.trees[v+1],b=_):(this.trees[v]=this._createTree(_,x),m=_,g=x),n&&console.log(`z${v}: ${this.trees[v].numItems} clusters in ${(performance.now()-y).toFixed(2)}ms`)}return n&&console.timeEnd("total time"),this}getClusters(e,n){let i=((e[0]+180)%360+360)%360-180;const r=Math.max(-90,Math.min(90,e[1]));let s=e[2]===180?180:((e[2]+180)%360+360)%360-180;const o=Math.max(-90,Math.min(90,e[3]));if(e[2]-e[0]>=360)i=-180,s=180;else if(i>s){const f=this.getClusters([i,r,180,o],n),h=this.getClusters([-180,r,s,o],n);return f.concat(h)}const a=this.trees[this._limitZoom(n)],c=a.range(vt(Ca(i)),vt(Ia(o)),vt(Ca(s)),vt(Ia(r))),l=a.data,u=[];for(const f of c)u.push(this._featureJSON(l,this.stride*f));return u}getChildren(e){const n=this._getOriginId(e),i=this._getOriginZoom(e),r="No cluster with the specified id.",s=this.trees[i];if(!s)throw new Error(r);const o=s.data;if(n>=s.numItems)throw new Error(r);const a=this.options.radius/(this.options.extent*Math.pow(2,i-1)),c=o[n*this.stride],l=o[n*this.stride+1],u=s.within(c,l,a*uo),f=[];for(const h of u){const d=h*this.stride;o[d+or]===e&&f.push(this._featureJSON(o,d))}if(f.length===0)throw new Error(r);return f}getLeaves(e,n,i){n=n||10,i=i||0;const r=[];return this._appendLeaves(r,e,n,i,0),r}getTile(e,n,i){return this._getTile(e,n,i,!1)}getTileRaw(e,n,i){return this._getTile(e,n,i,!0)}_getTile(e,n,i,r){const s=this.trees[this._limitZoom(e)],o=Math.pow(2,e),{extent:a,radius:c}=this.options,l=c/a,u=vt((i-l)/o),f=vt((i+1+l)/o),h={features:[]};return this._addTileFeatures(s.range(vt((n-l)/o),u,vt((n+1+l)/o),f),s.data,n,i,o,h,r),n===0&&this._addTileFeatures(s.range(vt(1-l/o),u,vt(1),f),s.data,o,i,o,h,r),n===o-1&&this._addTileFeatures(s.range(vt(0),u,vt(l/o),f),s.data,-1,i,o,h,r),h.features.length?h:null}getClusterExpansionZoom(e){let n=this._getOriginZoom(e)-1;for(;n<=this.options.maxZoom;){const i=this.getChildren(e);if(n++,i.length!==1)break;e=i[0].properties.cluster_id}return n}_appendLeaves(e,n,i,r,s){const o=this.getChildren(n);for(const a of o){const c=a.properties;if(c&&c.cluster?s+c.point_count<=r?s+=c.point_count:s=this._appendLeaves(e,c.cluster_id,i,r,s):s<r?s++:e.push(a),e.length===i)break}return s}_createTree(e,n){const i=new pu(n,this.options.nodeSize,Int32Array),r=this.stride;for(let s=0;s<n;s++)i.add(e[s*r],e[s*r+1]);return i.finish(),i.data=e,i}_addTileFeatures(e,n,i,r,s,o,a){for(const c of e){const l=c*this.stride,u=n[l+un]>1;let f,h,d;if(u)f=od(n,l,this.clusterProps),h=Ms(n[l]),d=Ms(n[l+1]);else{const y=n[l+kn];f=this.props[y],h=this.coords[2*y],d=this.coords[2*y+1]}const p=Math.round(this.options.extent*(h*s-i)),m=Math.round(this.options.extent*(d*s-r)),g=a?{type:4,x:p,y:m,tags:f}:{type:1,geometry:[[p,m]],tags:f},b=n[l+kn],v=u||this.options.generateId?b:this.ids?this.ids[b]:void 0;v!==void 0&&(g.id=v),o.features.push(g)}}_limitZoom(e){return Math.max(this.options.minZoom,Math.min(Math.floor(+e),this.options.maxZoom+1))}_cluster(e,n,i,r){const{radius:s,extent:o,reduce:a,minPoints:c,maxZoom:l}=this.options,u=s/(o*(1<<i))*uo,f=l+1,h=this.trees[i+1],d=this.stride,p=n*d,m=new Uint32Array(n);let g=0;for(let b=0;b<p;b+=d){if(e[b+ln]<=i)continue;e[b+ln]=i;const v=e[b],y=e[b+1],_=h.withinInto(v,y,u,m),x=e[b+un];let w=x;for(let T=0;T<_;T++){const C=m[T]*d;e[C+ln]>i&&(w+=e[C+un])}if(w>x&&w>=c){let T=v*x,C=y*x,L,P=-1;const N=((b/d|0)<<5)+(i+1)+this.numPoints;for(let O=0;O<_;O++){const B=m[O]*d;if(e[B+ln]<=i)continue;e[B+ln]=i;const G=e[B+un];T+=e[B]*G,C+=e[B+1]*G,e[B+or]=N,a&&(L||(L=this._map(e,b,!0),P=this.clusterProps.length,this.clusterProps.push(L)),a(L,this._map(e,B)))}e[b+or]=N,r[g]=T/w,r[g+1]=C/w,r[g+ln]=f,r[g+kn]=N,r[g+or]=-1,r[g+un]=w,a&&(r[g+Fc]=P),g+=d}else{for(let T=0;T<d;T++)r[g+T]=e[b+T];if(g+=d,w>1)for(let T=0;T<_;T++){const C=m[T]*d;if(!(e[C+ln]<=i)){e[C+ln]=i;for(let L=0;L<d;L++)r[g+L]=e[C+L];g+=d}}}}return g/d}_getOriginId(e){return e-this.numPoints>>5}_getOriginZoom(e){return(e-this.numPoints)%32}_featureJSON(e,n){const i=e[n+kn],r=e[n+un]>1,s=r?i:this.ids?this.ids[i]:void 0,o=r?od(e,n,this.clusterProps):this.props[i],a=r?[ad(Ms(e[n])),cd(Ms(e[n+1]))]:[ad(this.coords[2*i]),cd(this.coords[2*i+1])],c={type:"Feature",properties:o,geometry:{type:"Point",coordinates:a}};return s!==void 0&&(c.id=s),c}_map(e,n,i){if(e[n+un]>1){const o=this.clusterProps[e[n+Fc]];return i?Object.assign({},o):o}const r=this.props[e[n+kn]],s=this.options.map(r);return i&&s===r?Object.assign({},s):s}}function od(t,e,n){const i=t[e+un],r=i>=1e4?`${Math.round(i/1e3)}k`:i>=1e3?`${Math.round(i/100)/10}k`:i,s=t[e+Fc],o=s===-1?{}:Object.assign({},n[s]);return Object.assign(o,{cluster:!0,cluster_id:t[e+kn],point_count:i,point_count_abbreviated:r})}function Ca(t){return t/360+.5}function Ia(t){const e=Math.sin(t*Math.PI/180),n=.5-.25*Math.log((1+e)/(1-e))/Math.PI;return n<0?0:n>1?1:n}function ad(t){return(t-.5)*360}function cd(t){const e=(180-t*360)*Math.PI/180;return 360*Math.atan(Math.exp(e))/Math.PI-90}const lE=[-180,-85,180,85];class uE{constructor(e,n={}){this.features=[],this.positions=new Float32Array(0),this.sizes=new Float32Array(0),this.colors=new Float32Array(0),this.clusteredZoom=-1,this.modelResources=new Ye,this.device=null,this.model=null,this.id=je(n,"cluster-layer"),this.data=e,this.visible=We(n),this.pickable=Ut(n),this.onHover=n.onHover,this.onClick=n.onClick,this.maxZoom=n.maxClusterZoom??16,this.radiusOption=n.radius??5,this.colorOption=n.fill??"#3873d9",this.opacity=Ze(n);const i=On(e),r=[];for(let s=0;s<e.length;s++)r.push({type:"Feature",geometry:{type:"Point",coordinates:[i[s*2],i[s*2+1]]},properties:Wr(e,s)??{}});this.index=new cE({radius:n.clusterRadiusPixels??40,maxZoom:this.maxZoom,minPoints:n.minPoints??2}),this.index.load(r),this.applyClusters(0)}build({device:e}){this.modelResources.destroy(),this.device=e,this.model=this.createModel(e)}draw(e,n){const i=n,r=Math.max(0,Math.min(this.maxZoom,Math.floor(i.zoom)));r!==this.clusteredZoom&&this.applyClusters(r);const s=this.model;s&&(s.props.uniforms=gt(i),s.draw(e))}pick(e,n){return ly(this.positions,e,n,this.sizes)}getFeatureProperties(e){return this.features[e].properties}destroy(){this.modelResources.destroy(),this.model=null,this.device=null}applyClusters(e){this.clusteredZoom=e,this.features=this.index.getClusters(lE,e).map(r=>{const o={...r.properties??{}},a=o.cluster,c=o.cluster_id,l=o.point_count;return delete o.cluster,delete o.cluster_id,delete o.point_count,delete o.point_count_abbreviated,{...r,properties:a?{...o,isCluster:!0,clusterId:c,pointCount:l}:{...o,isCluster:!1}}});const n=this.features.length;this.positions=new Float32Array(n*2);for(let r=0;r<n;r++){const[s,o]=this.features[r].geometry.coordinates;this.positions[r*2]=s,this.positions[r*2+1]=o}const i=s2(r=>this.features[r].properties,n,this.radiusOption);for(let r=0;r<i.length;r++)i[r]=i[r]*2;this.sizes=i,this.colors=ru(r=>this.features[r].properties,n,this.colorOption,this.opacity),this.modelResources.destroy(),this.model=null,this.device&&(this.model=this.createModel(this.device))}createModel(e){return this.positions.length===0?null:this.modelResources.add(new Ge(e,{id:this.id,vs:Y0,fs:Z0,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.modelResources.add(e.createBuffer({data:this.positions})),a_size:this.modelResources.add(e.createBuffer({data:this.sizes})),a_color:this.modelResources.add(e.createBuffer({data:this.colors}))},parameters:at}))}}class fE{constructor(e){this.pickable=!1,this.resources=new Ye,this.device=null,this.image=null,this.globe=!1,this.model=null,this.id=je(e,"bitmap-layer"),this.visible=We(e),this.url=e.image,this.opacity=Ze(e),this.coordinates=ty(e.bounds)}async build({device:e,viewport:n},i){this.destroy();const r=await Zn(this.url,i);this.device=e,this.image=r,this.buildModel(e,r,n.projection==="globe")}buildModel(e,n,i){this.resources.destroy(),this.globe=i;const r=oo(this.coordinates,i?64:1);this.model=iy(e,this.resources,this.id,r,n)}draw(e,n){const i=n.projection==="globe";this.device&&this.image&&i!==this.globe&&this.buildModel(this.device,this.image,i),this.model&&fu(this.model,e,n,this.opacity)}pick(){return null}destroy(){this.resources.destroy(),this.device=null,this.image=null,this.model=null}}const hE=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),dE=`#version 300 es
in vec2 a_pos;
in vec2 a_uv;
in vec4 a_uv_rect;
in vec3 a_layout;
in vec4 a_transform;
in float a_size;
in vec4 a_color;
#ifdef COLLISION
in float a_visible;
#endif
out vec2 v_uv;
out vec4 v_color;
${Mt}
void main(void) {
#ifdef COLLISION
  if (a_visible == 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
#endif
  vec3 screen = projectToScreen(a_pos);
  vec2 size = vec2(a_layout.x, 1.0) * a_size;
  vec2 p = (a_uv - a_layout.yz) * size;
  float c = a_transform.z;
  float s = a_transform.w;
  screen.xy += (vec2(c * p.x - s * p.y, s * p.x + c * p.y) + a_transform.xy) * u_dpr;
  gl_Position = screenToNdc(screen);
  v_uv = mix(a_uv_rect.xy, a_uv_rect.zw, a_uv);
  v_color = a_color;
}
`,pE=`#version 300 es
precision highp float;
in vec2 v_uv;
in vec4 v_color;
uniform sampler2D u_icon;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_icon, v_uv);
  fragColor = vec4(c.rgb * v_color.rgb, c.a * v_color.a);
}
`;class mE{constructor(e,n){this.resources=new Ye,this.model=null,this.id=je(n,"icon-layer"),this.data=e;const i=n.iconAtlasUrl??n.iconUrl;V(i,"Icon layer requires iconUrl or iconAtlasUrl"),V(!n.iconAtlasUrl||n.iconMapping&&Object.keys(n.iconMapping).length>0,"iconAtlasUrl requires a non-empty iconMapping"),this.atlas=i,this.iconMapping=n.iconMapping;const r=n.iconMapping?Object.keys(n.iconMapping)[0]:"__single__";this.iconNames=zt(e,n.iconKey??r),V(this.iconNames.every(a=>typeof a=="string"&&a.length>0),"icon.iconKey must resolve to non-empty strings"),this.visible=We(n),this.pickable=Ut(n),this.onHover=n.onHover,this.onClick=n.onClick,this.positions=On(e),this.collisionGroup=n.collisionGroup,this.sizes=Xe(e,n.height??16),this.colors=mn(e,n.tint??"#ffffff",Ze(n)),this.anchors=n.anchor===void 0?void 0:zt(e,n.anchor);const s=zt(e,n.offset??[0,0]),o=Xe(e,n.rotation??0);if(this.transforms=new Float32Array(e.length*4),s.forEach(([a,c],l)=>{const u=o[l]*Math.PI/180;this.transforms.set([a,c,Math.cos(u),Math.sin(u)],l*4)}),n.collision||this.collisionGroup!==void 0){const a=Xe(e,n.collisionPriority??0);this.getCollisionSymbols=()=>this.bounds?.flatMap((c,l)=>this.sizes[l]<=0||this.colors[l*4+3]<=0?[]:[{index:l,position:[this.positions[l*2],this.positions[l*2+1]],bounds:jT(c,this.transforms,l),priority:a[l],featureId:e.featureIds?.[l]}])??[]}}async build({device:e},n){if(this.positions.length===0)return;this.resources.destroy();const i=await Zn(this.atlas,n),r=this.iconMapping??{__single__:{x:0,y:0,width:i.width,height:i.height}},s=j2(this.iconNames,r,i.width,i.height);this.bounds=this.iconNames.map((a,c)=>{const l=c*3,u=this.sizes[c],f=s.layouts[l]*u;this.anchors&&s.layouts.set(this.anchors[c],l+1);const h=-s.layouts[l+1]*f,d=-s.layouts[l+2]*u;return[h,d,h+f,d+u]});const o=this.resources.add(e.createTexture({id:`${this.id}-texture`,data:i,width:i.width,height:i.height,sampler:{magFilter:"linear",minFilter:"linear"}}));this.getCollisionSymbols&&(this.visibilityBuffer=this.resources.add(e.createBuffer({data:new Float32Array(this.data.length).fill(1),usage:H.VERTEX|H.COPY_DST}))),this.model=this.resources.add(new Ge(e,{id:this.id,vs:dE,fs:pE,defines:this.visibilityBuffer?{COLLISION:!0}:{},topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_pos",stepMode:"instance",format:"float32x2"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},{name:"a_uv_rect",stepMode:"instance",format:"float32x4"},{name:"a_layout",stepMode:"instance",format:"float32x3"},{name:"a_transform",stepMode:"instance",format:"float32x4"},{name:"a_size",stepMode:"instance",format:"float32"},{name:"a_color",stepMode:"instance",format:"float32x4"},...this.visibilityBuffer?[{name:"a_visible",stepMode:"instance",format:"float32"}]:[]],vertexCount:6,instanceCount:this.data.length,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_uv:this.resources.add(e.createBuffer({data:hE})),a_uv_rect:this.resources.add(e.createBuffer({data:s.uvRects})),a_layout:this.resources.add(e.createBuffer({data:s.layouts})),a_transform:this.resources.add(e.createBuffer({data:this.transforms})),a_size:this.resources.add(e.createBuffer({data:this.sizes})),a_color:this.resources.add(e.createBuffer({data:this.colors})),...this.visibilityBuffer&&{a_visible:this.visibilityBuffer}},bindings:{u_icon:o},parameters:at}))}draw(e,n){const i=this.model;i&&(i.props.uniforms=gt(n),i.draw(e))}pick(e,n){const i=this.visibleBounds??this.bounds;return i?dc(this.positions,i,e,n,this.transforms):null}applyCollisionSymbols(e){if(!this.bounds||!this.visibilityBuffer)return;this.visibleBounds=this.bounds.map((i,r)=>e.has(r)?i:void 0);const n=new Float32Array(this.bounds.length);for(const i of e.keys())n[i]=1;this.visibilityBuffer.write(n)}destroy(){this.resources.destroy(),this.model=null,this.bounds=void 0,this.visibleBounds=void 0,this.visibilityBuffer=void 0}}const br=1e20,mu=new Float64Array(256);for(let t=0;t<256;t++){const e=.5-Math.pow(t/255,.45454545454545453);mu[t]=e*Math.abs(e)}mu[255]=-br;class gE{constructor({fontSize:e=24,buffer:n=3,radius:i=8,cutoff:r=.25,fontFamily:s="sans-serif",fontWeight:o="normal",fontStyle:a="normal",lang:c=null}={}){n=this.buffer=Math.round(n),this.radius=i,this.cutoff=r,this.lang=c;const l=this.size=Math.ceil(e)+n*4,u=this._createCanvas(l),f=this.ctx=u.getContext("2d",{willReadFrequently:!0});f.font=`${a} ${o} ${e}px ${s}`,f.textBaseline="alphabetic",f.textAlign="left",f.fillStyle="black",c&&(f.lang=c);const d=(this.maxGlyphDim=l-n)+2*n;this.gridOuter=new Float64Array(d*d),this.gridInner=new Float64Array(d*d),this.f=new Float64Array(d),this.z=new Float64Array(d+1),this.v=new Uint16Array(d)}_createCanvas(e){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(e,e);const n=document.createElement("canvas");return n.width=n.height=e,n}draw(e){const{width:n,actualBoundingBoxAscent:i,actualBoundingBoxDescent:r,actualBoundingBoxLeft:s,actualBoundingBoxRight:o}=this.ctx.measureText(e),a=Math.ceil(i),c=Math.floor(-s),l=Math.max(0,Math.min(this.maxGlyphDim,Math.ceil(o)-c)),u=Math.max(0,Math.min(this.maxGlyphDim,a+Math.ceil(r))),f=l+2*this.buffer,h=u+2*this.buffer,d=f*h,p=new Uint8ClampedArray(d),m={data:p,width:f,height:h,glyphWidth:l,glyphHeight:u,glyphTop:a,glyphLeft:c,glyphAdvance:n};if(l===0||u===0)return m;const{ctx:g,buffer:b,gridInner:v,gridOuter:y}=this;g.clearRect(b,b,l,u),g.fillText(e,b-c,b+a);const _=g.getImageData(b,b,l,u);y.fill(br,0,d),v.fill(0,0,d);let x=3;for(let L=0;L<u;L++){let P=(L+b)*f+b;for(let N=0;N<l;N++,x+=4,P++){const O=_.data[x];if(O===0)continue;const B=mu[O];y[P]=Math.max(0,B),v[P]=Math.max(0,-B)}}ld(y,0,0,f,h,f,this.f,this.v,this.z,b);const w=Math.min(b,1);ld(v,b-w,b-w,l+2*w,u+2*w,f,this.f,this.v,this.z);const T=255/this.radius,C=255*(1-this.cutoff);for(let L=0;L<d;L++){const P=Math.sqrt(y[L])-Math.sqrt(v[L]);p[L]=C-T*P}return m}}function ld(t,e,n,i,r,s,o,a,c,l=0){for(let u=e+l;u<e+i-l;u++)ud(t,n*s+u,s,r,o,a,c);for(let u=n;u<n+r;u++)ud(t,u*s+e,1,i,o,a,c)}function ud(t,e,n,i,r,s,o){s[0]=0,o[0]=-br,o[1]=br,r[0]=t[e];for(let a=1,c=0;a<i;a++){const l=r[a]=t[e+a*n],u=a*a;let f;do{const h=s[c];f=(l-r[h]+u-h*h)/(a-h)/2}while(f<=o[c]&&--c>-1);c++,s[c]=a,o[c]=f,o[c+1]=br}for(let a=0,c=0;a<i;a++){for(;o[c+1]<a;)c++;const l=s[c],u=a-l;t[e+a*n]=r[l]+u*u}}function yE(t,e){const n=[];let i=0,r=0,s=0;for(const o of t)i+o.width>e&&i>0&&(i=0,r+=s,s=0),n.push([i,r]),i+=o.width,s=Math.max(s,o.height);return{positions:n,atlasHeight:r+s}}function bE(t,e,n=512){const i=Math.ceil(e.fontSize/8),r=new gE({fontSize:e.fontSize,buffer:i,radius:8,cutoff:.25,fontFamily:e.fontFamily,fontWeight:e.fontWeight}),s=[...new Set(t)],o=s.map(h=>r.draw(h)),{positions:a,atlasHeight:c}=yE(o.map(h=>({width:h.width,height:h.height})),n),l=document.createElement("canvas");l.width=n,l.height=Math.max(1,c);const u=l.getContext("2d"),f=new Map;return s.forEach((h,d)=>{const p=o[d],[m,g]=a[d],b=u.createImageData(p.width,p.height);for(let v=0;v<p.data.length;v++){const y=p.data[v];b.data[v*4]=y,b.data[v*4+1]=y,b.data[v*4+2]=y,b.data[v*4+3]=255}u.putImageData(b,m,g),f.set(h,{x:m,y:g,width:p.width,height:p.height,glyphLeft:p.glyphLeft,glyphTop:p.glyphTop,glyphHeight:p.glyphHeight,advance:p.glyphAdvance})}),{cells:f,width:l.width,height:l.height,buffer:i,texture:l}}function Ea(t,e){let n=0;for(const i of t)n+=e.get(i)?.advance??0;return n}function La(t,e,n=.5){let i=0,r=0;for(const s of t){const o=e.get(s);o&&(i=Math.max(i,o.glyphTop),r=Math.max(r,o.glyphHeight-o.glyphTop))}return i-(i+r)*n}function vE(t,e,n,i){let r=0,s=1;for(const[o,a]of[[-e,t[0]],[e,i.width/i.dpr-t[0]],[-n,t[1]],[n,i.height/i.dpr-t[1]]])if(o<0)r=Math.max(r,a/o);else if(o>0)s=Math.min(s,a/o);else if(a<0)return;return r<s?[r,s]:void 0}function _E(t,e,n){let i;for(const u of t){const f=u.map(g=>{const[b,v]=n.project(g);return{screen:[b/n.dpr,v/n.dpr],depth:n.projectDepth?.(g)??0}});let h=[],d=0,p=0;const m=g=>(d>=e&&h.length&&(!g||d>g.length)&&(g={anchor:u[p],segments:h,length:d}),h=[],d=0,g);for(let g=1;g<f.length;g++){const b=f[g-1],v=f[g];if(b.depth>1||v.depth>1){i=m(i),p=g;continue}const y=v.screen[0]-b.screen[0],_=v.screen[1]-b.screen[1],x=Math.hypot(y,_);if(!Number.isFinite(x)||x<1e-6)continue;const w=vE(b.screen,y,_,n);if(!w){i=m(i),p=g;continue}const[T,C]=w,L=C-T,P=v.depth-b.depth;h.push({start:[b.screen[0]+y*T,b.screen[1]+_*T],depth:b.depth+P*T,endDepth:b.depth+P*C,dx:y*L,dy:_*L,length:x*L,offset:d}),d+=x*L,C<1&&(i=m(i),p=g)}i=m(i)}if(!i)return;const{anchor:r,segments:s,length:o}=i,a=s.find(u=>u.offset+u.length>=o/2),c=a.dx<0||a.dx===0&&a.dy>0;let l=c?s.length-1:0;return{anchor:r,at(u){const f=(o-e)/2+(c?e-u:u);for(;l>0&&f<s[l].offset;)l--;for(;l<s.length-1&&f>s[l].offset+s[l].length;)l++;const{start:h,depth:d,endDepth:p,dx:m,dy:g,length:b,offset:v}=s[l],y=(f-v)/b,_=c?-1:1;return{x:h[0]+m*y,y:h[1]+g*y,cos:_*m/b,sin:_*g/b,depth:d+(p-d)*y}}}}const xE=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),Ra=24,SE=`#version 300 es
#ifndef LINE_PLACEMENT
in vec2 a_pos;
#endif
in vec4 a_rect;   // 相对锚点 [x, y, w, h]（atlas 字号系）
in vec2 a_uv;     // 角点 0/1
in vec4 a_tlbr;   // 图集 UV
in vec3 a_transform;
#ifdef LINE_PLACEMENT
in vec3 a_path;
#endif
in vec4 a_color;
#ifdef COLLISION
in float a_visible;
#endif
out vec2 v_uv;
out vec4 v_color;
${Mt}
void main(void) {
#ifdef COLLISION
  if (a_visible == 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
#endif
  vec2 px = a_rect.xy + a_uv * a_rect.zw;
#ifdef LINE_PLACEMENT
  mat2 rotation = mat2(a_path.x, a_path.y, -a_path.y, a_path.x);
  vec3 screen = vec3((rotation * px * a_transform.z + a_transform.xy) * u_dpr, a_path.z);
#else
  vec3 screen = projectToScreen(a_pos);
  screen.xy += (px * a_transform.z + a_transform.xy) * u_dpr;
#endif
  gl_Position = screenToNdc(screen);
  v_uv = mix(a_tlbr.xy, a_tlbr.zw, a_uv);
  v_color = a_color;
}
`,wE=`#version 300 es
precision highp float;
in vec2 v_uv;
in vec4 v_color;
uniform sampler2D u_atlas;
uniform vec4 u_outline;
out vec4 fragColor;
void main(void) {
  float d = texture(u_atlas, v_uv).r;
  // tiny-sdf 编码中字形内值高，当前 cutoff 使边缘位于 0.75
  float fill = smoothstep(0.65, 0.85, d);
  // 描边环：边缘外一圈（≈2px @atlas 字号），u_outline.a = 0 时退化为纯字面
  float ring = smoothstep(0.45, 0.75, d);
  float hasOutline = step(0.001, u_outline.a);
  float alpha = mix(fill, max(fill, ring), hasOutline);
  vec4 col = mix(u_outline, v_color, fill);
  fragColor = vec4(col.rgb, col.a * alpha);
}
`;class ME{constructor(e,n){this.pathGlyphs=[],this.anchorOffsets=[],this.visibleBounds=[],this.bounds=[],this.resources=new Ye,this.model=null,this.id=je(n,"text-layer"),this.data=e,this.visible=We(n),this.pickable=Ut(n),this.onHover=n.onHover,this.onClick=n.onClick,this.fontFamily=n.fontFamily??"sans-serif",this.fontWeight=n.fontWeight??"normal",this.texts=zt(e,n.text),V(this.texts.every(r=>typeof r=="string"),"text.text must resolve to strings"),this.paths=n.placement==="line"?P0(e):void 0,this.positions=this.paths?new Float32Array(e.length*2):On(e),this.pathWidths=new Float32Array(this.paths?e.length:0),this.paths&&(this.texts=this.texts.map(r=>r.replace(/[\r\n]+/g," "))),this.sizes=Xe(e,n.fontSize??14),this.colors=mn(e,n.fill??"#333333",Ze(n)),this.anchors=zt(e,n.anchor??[.5,.5]),this.offsets=zt(e,n.offset??[0,0]),this.maxWidth=n.wrapWidth??1/0,this.lineHeight=n.lineHeight??1.2,this.anchorCandidates=this.paths?void 0:n.anchorCandidates,this.collisionGroup=n.collisionGroup;const i=n.collision||this.collisionGroup!==void 0||this.anchorCandidates?.length;if(this.glyphOffsets=new Uint32Array(i||this.paths?e.length+1:0),i){const r=Xe(e,n.collisionPriority??0);this.collisionOrder=Array.from(r.keys()).sort((s,o)=>r[o]-r[s]),(this.collisionGroup!==void 0||this.anchorCandidates?.length)&&(this.getCollisionSymbols=s=>(this.updatePathLayout(s),this.bounds.flatMap((o,a)=>o&&this.colors[a*4+3]>0?[{index:a,bounds:o,position:[this.positions[a*2],this.positions[a*2+1]],priority:r[a],featureId:this.paths?void 0:e.featureIds?.[a],alternatives:this.anchorOffsets[a]?.map(([c,l])=>[o[0]+c,o[1]+l,o[2]+c,o[3]+l])}]:[])))}this.outline=Et(n.haloColor??"#00000000"),this.charSet=[...new Set(this.texts.join("").replace(/[\r\n]/g,""))]}async build({device:e}){if(this.charSet.length===0)return;this.resources.destroy(),this.collisionViewport=void 0,this.pathViewport=void 0,this.pathGlyphs.length=0;const n=bE(this.charSet,{fontSize:Ra,fontFamily:this.fontFamily,fontWeight:this.fontWeight}),i=this.resources.add(e.createTexture({id:`${this.id}-atlas`,data:n.texture,width:n.width,height:n.height,sampler:{magFilter:"linear",minFilter:"linear"}})),r=[],s=[],o=[],a=[],c=[];this.bounds=[],this.anchorOffsets=[];for(let u=0;u<this.texts.length;u++){this.glyphOffsets.length&&(this.glyphOffsets[u]=a.length/3);const f=this.texts[u];if(!f)continue;const h=this.sizes[u]/Ra,[d,p]=this.anchors[u],[m,g]=this.offsets[u],[b,v,y,_]=[this.colors[u*4],this.colors[u*4+1],this.colors[u*4+2],this.colors[u*4+3]],x=this.paths?[f]:WT(f,this.maxWidth/h,L=>n.cells.get(L).advance),w=this.lineHeight*Ra,T=La(f,n.cells,p)-(x.length-1)*w*p;if(this.paths&&(this.pathWidths[u]=Ea(f,n.cells)*h),this.anchorCandidates?.length){const L=Math.max(...x.map(N=>Ea(N,n.cells))),P=La(f,n.cells,0)-La(f,n.cells,1)+(x.length-1)*w;this.anchorOffsets[u]=this.anchorCandidates.map(([N,O])=>[(d-N)*L*h,(p-O)*P*h])}const C=[1/0,1/0,-1/0,-1/0];for(const[L,P]of x.entries()){let N=this.paths?0:-Ea(P,n.cells)*d;for(const O of P){const B=n.cells.get(O),A=(this.paths?-B.advance/2:N)+B.glyphLeft-n.buffer,E=T+L*w-B.glyphTop-n.buffer,R=B.x/n.width,F=B.y/n.height,M=(B.x+B.width)/n.width,I=(B.y+B.height)/n.height;this.paths||r.push(this.positions[u*2],this.positions[u*2+1]),s.push(A,E,B.width,B.height),o.push(R,F,M,I),a.push(m,g,h),c.push(b,v,y,_),this.paths&&this.pathGlyphs.push({advance:(N+B.advance/2)*h,bounds:[(A+n.buffer)*h,(E+n.buffer)*h,(A+B.width-n.buffer)*h,(E+B.height-n.buffer)*h]}),B.glyphHeight>0&&(C[0]=Math.min(C[0],(A+n.buffer)*h+m),C[1]=Math.min(C[1],(E+n.buffer)*h+g),C[2]=Math.max(C[2],(A+B.width-n.buffer)*h+m),C[3]=Math.max(C[3],(E+B.height-n.buffer)*h+g)),N+=B.advance}}C[0]!==1/0&&(this.bounds[u]=C)}this.glyphOffsets.length&&(this.glyphOffsets[this.texts.length]=a.length/3),this.collisionOrder&&(this.visibility=new Float32Array(a.length/3),this.visibilityBuffer=this.resources.add(e.createBuffer({data:this.visibility,usage:H.VERTEX|H.COPY_DST})));const l=Float32Array.from(a);(this.paths||this.anchorCandidates?.length)&&(this.transforms=l),this.transformBuffer=this.resources.add(e.createBuffer({data:l,...this.transforms&&{usage:H.VERTEX|H.COPY_DST}})),this.paths&&(this.pathTransforms=new Float32Array(a.length),this.pathBuffer=this.resources.add(e.createBuffer({data:this.pathTransforms,usage:H.VERTEX|H.COPY_DST}))),this.model=this.resources.add(new Ge(e,{id:this.id,vs:SE,fs:wE,defines:{...this.visibilityBuffer&&{COLLISION:!0},...this.pathBuffer&&{LINE_PLACEMENT:!0}},topology:"triangle-list",isInstanced:!0,bufferLayout:[...this.paths?[]:[{name:"a_pos",stepMode:"instance",format:"float32x2"}],{name:"a_rect",stepMode:"instance",format:"float32x4"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},{name:"a_tlbr",stepMode:"instance",format:"float32x4"},{name:"a_transform",stepMode:"instance",format:"float32x3"},...this.pathBuffer?[{name:"a_path",stepMode:"instance",format:"float32x3"}]:[],{name:"a_color",stepMode:"instance",format:"float32x4"},...this.visibilityBuffer?[{name:"a_visible",stepMode:"instance",format:"float32"}]:[]],vertexCount:6,instanceCount:a.length/3,attributes:{...!this.paths&&{a_pos:this.resources.add(e.createBuffer({data:Float32Array.from(r)}))},a_rect:this.resources.add(e.createBuffer({data:Float32Array.from(s)})),a_uv:this.resources.add(e.createBuffer({data:xE})),a_tlbr:this.resources.add(e.createBuffer({data:Float32Array.from(o)})),a_transform:this.transformBuffer,...this.pathBuffer&&{a_path:this.pathBuffer},a_color:this.resources.add(e.createBuffer({data:Float32Array.from(c)})),...this.visibilityBuffer&&{a_visible:this.visibilityBuffer}},bindings:{u_atlas:i},parameters:at}))}draw(e,n){const i=this.model;i&&(this.updatePathLayout(n),this.updateCollision(n),i.props.uniforms={...gt(n),u_outline:this.outline},i.draw(e))}pick(e,n){return this.updatePathLayout(n),this.updateCollision(n),this.paths?this.pickPath(e,n):this.collisionOrder?dc(this.positions,this.visibleBounds,e,n):dc(this.positions,this.bounds,e,n)}destroy(){this.resources.destroy(),this.model=null,this.bounds=[],this.visibleBounds=[],this.visibility=void 0,this.visibilityBuffer=void 0,this.transforms=void 0,this.transformBuffer=void 0,this.anchorOffsets=[],this.collisionViewport=void 0,this.pathViewport=void 0,this.pathBuffer=void 0,this.pathTransforms=void 0}updateCollision(e){!this.collisionOrder||!this.visibility||this.collisionViewport===e||(this.visibleBounds=KT(this.positions,this.bounds,this.collisionOrder,e),this.writeCollision(e))}applyCollisionSymbols(e,n){this.visibleBounds=this.bounds.map((i,r)=>{const s=e.get(r);if(!i||s===void 0)return;const[o,a]=this.anchorOffsets[r]?.[s-1]??[0,0];if(this.transforms&&!this.paths){const[c,l]=this.offsets[r];for(let u=this.glyphOffsets[r];u<this.glyphOffsets[r+1];u++)this.transforms[u*3]=c+o,this.transforms[u*3+1]=l+a}return[i[0]+o,i[1]+a,i[2]+o,i[3]+a]}),this.transforms&&!this.paths&&this.transformBuffer?.write(this.transforms),this.writeCollision(n)}writeCollision(e){if(this.visibility){this.collisionViewport=e;for(let n=0;n<this.texts.length;n++)this.visibility.fill(this.visibleBounds[n]?1:0,this.glyphOffsets[n],this.glyphOffsets[n+1]);this.visibilityBuffer?.write(this.visibility)}}updatePathLayout(e){if(!(!this.paths||!this.transforms||!this.pathTransforms||this.pathViewport===e)){this.pathViewport=e,this.bounds=[];for(let n=0;n<this.paths.length;n++){const i=this.glyphOffsets[n],r=this.glyphOffsets[n+1];if(i===r)continue;const s=_E(this.paths[n],this.pathWidths[n],e);if(!s){for(let f=i;f<r;f++)this.pathTransforms[f*3+2]=2;continue}this.positions.set(s.anchor,n*2);const[o,a]=e.project([this.positions[n*2],this.positions[n*2+1]]),[c,l]=this.offsets[n],u=[1/0,1/0,-1/0,-1/0];for(let f=i;f<r;f++){const{advance:h,bounds:[d,p,m,g]}=this.pathGlyphs[f],{x:b,y:v,cos:y,sin:_,depth:x}=s.at(h),w=b+c*y-l*_,T=v+c*_+l*y;if(this.transforms[f*3]=w,this.transforms[f*3+1]=T,this.pathTransforms.set([y,_,x],f*3),g<=p)continue;const C=w-o/e.dpr+(d+m)/2*y-(p+g)/2*_,L=T-a/e.dpr+(d+m)/2*_+(p+g)/2*y,P=(m-d)/2*Math.abs(y)+(g-p)/2*Math.abs(_),N=(m-d)/2*Math.abs(_)+(g-p)/2*Math.abs(y);u[0]=Math.min(u[0],C-P),u[1]=Math.min(u[1],L-N),u[2]=Math.max(u[2],C+P),u[3]=Math.max(u[3],L+N)}u[0]!==1/0&&(this.bounds[n]=u)}this.transformBuffer?.write(this.transforms),this.pathBuffer?.write(this.pathTransforms)}}pickPath(e,n){const[i,r]=e.map(o=>o/n.dpr),s=this.collisionOrder?this.visibleBounds:this.bounds;for(let o=0;o<s.length;o++)if(s[o])for(let a=this.glyphOffsets[o];a<this.glyphOffsets[o+1];a++){const c=a*3,[l,u]=this.pathTransforms.subarray(c,c+2),f=i-this.transforms[c],h=r-this.transforms[c+1],d=f*l+h*u,p=-f*u+h*l,[m,g,b,v]=this.pathGlyphs[a].bounds;if(v>g&&d>=m&&d<=b&&p>=g&&p<=v)return o}return null}}const TE=`#version 300 es
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(pos, 0.0, 1.0);
}
`,AE=`#version 300 es
precision highp float;
uniform vec4 u_color;
out vec4 fragColor;
void main(void) {
  fragColor = u_color;
}
`,CE=`#version 300 es
in vec3 a_pos;
${Mt}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, 0.0);
}
`,IE=`#version 300 es
precision highp float;
out vec4 fragColor;
void main(void) {
  fragColor = vec4(0.0);
}
`;class EE{constructor(e,n={}){this.pickable=!1,this.resources=new Ye,this.device=null,this.globe=!1,this.veilModel=null,this.maskModel=null,this.id=je(n,"mask-layer"),this.data=e,this.visible=We(n);const i=O0(e);e.length>0&&V(i[0]?.length,"Mask layer requires at least one Polygon feature"),this.polygons=i[0]??[],this.veil=Et(n.overlayColor??"#00000080");const r=Ze(n);this.veil[3]*=r,n.targetLayerIds&&(V(n.targetLayerIds.length>0&&n.targetLayerIds.every(s=>s.trim().length>0),"mask.targetLayerIds must contain at least one ID and no blank IDs"),this.maskTargets=[...new Set(n.targetLayerIds)],this.maskMode=n.clipMode??"inside")}build({device:e,viewport:n}){this.polygons.length!==0&&(this.device=e,this.buildModels(e,n.projection==="globe"))}buildModels(e,n){this.resources.destroy(),this.globe=n;const i=this.maskTargets?this.polygons:[[this.polygons[0][0]]],{positions:r}=q0([i],[0],!1,n);this.maskModel=this.resources.add(new Ge(e,{id:`${this.id}-stencil`,vs:CE,fs:IE,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"}],vertexCount:r.length/3,attributes:{a_pos:this.resources.add(e.createBuffer({data:r}))},parameters:{colorMask:0,depthWriteEnabled:!1,depthCompare:"always",stencilReadMask:255,stencilWriteMask:this.maskTargets?1:2,stencilCompare:"always",stencilPassOperation:this.maskTargets?"replace":"invert"}})),!this.maskTargets&&(this.veilModel=this.resources.add(new Ge(e,{id:this.id,vs:TE,fs:AE,topology:"triangle-list",vertexCount:3,parameters:at,uniforms:{u_color:this.veil}})))}draw(e,n){this.veilModel&&(this.drawMask(e,n),this.veilModel.draw(e),this.drawMask(e,n))}drawMask(e,n){const i=n.projection==="globe";this.device&&i!==this.globe&&this.buildModels(this.device,i),this.maskModel&&(this.maskModel.props.uniforms=gt(n),this.maskModel.draw(e))}containsMaskPoint(e,n){return this.polygons.some(i=>cu(i,e,n))}pick(){return null}destroy(){this.resources.destroy(),this.device=null,this.veilModel=null,this.maskModel=null}}class LE{constructor(e){if(this.pickable=!1,this.retryAt=new Map,this.retryTimers=new Map,this.models=new Map,this.textures=new Map,this.device=null,this.lastKey="",this.invalidate=()=>{},this.id=je(e,"raster-tile-layer"),this.visible=We(e),this.tileData=Array.isArray(e.data)?[...e.data]:e.data,typeof this.tileData!="function"){const n=Array.isArray(this.tileData)?this.tileData:[this.tileData];V(n.length>0&&n.every(i=>typeof i=="string"&&["{z}","{x}","{y}"].every(r=>i.includes(r))),"raster-tile.data requires XYZ URL templates or a loader function")}this.minZoom=e.minTileZoom??0,this.maxZoom=e.maxTileZoom??20,V(!(this.maxZoom<this.minZoom),"maxTileZoom must not be less than minTileZoom"),this.opacity=Ze(e),this.source=new du({maxCacheSize:e.maxCacheSize??128,cancelInvisibleRequests:typeof this.tileData=="function",load:(n,i)=>this.loadTile(n,i),invalidate:()=>this.invalidate(),onError:(n,i)=>this.onTileError(n,i)})}build({device:e,invalidate:n}){this.device=e,this.invalidate=n}draw(e,n){const i=this.device;if(!i)return;const r=n,s=r.projection==="globe",o=Math.max(0,r.zoom)<this.minZoom?[]:ay(r,this.maxZoom),a=o.map(Vn),c=new Set,l=new Set(a.map(Ce)),u=[],f=Math.max(0,Math.floor(this.minZoom));for(let p=0;p<o.length;p++){const m=a[p],g=this.loadedAncestor(m,f);if(g)l.add(Ce(g)),u.push({tile:o[p],source:g});else if(m.z>f){const b=Ce(In(m,f));c.add(b),l.add(b)}}this.source.setVisible(l);for(const p of a)c.add(Ce(p));const h=Date.now();for(const p of c)h>=(this.retryAt.get(p)??0)&&this.source.ensure(p);const d=`${s}:`+u.map(({tile:p,source:m})=>`${Ce(p)}:${Ce(m)}`).join("|");d!==this.lastKey&&(this.syncModels(i,u,s),this.lastKey=d);for(const{model:p}of this.models.values())fu(p,e,n,this.opacity)}pick(){return null}destroy(){this.source.clear();for(const e of this.retryTimers.values())clearTimeout(e);this.retryTimers.clear();for(const{resources:e}of this.models.values())e.destroy();this.models.clear();for(const e of this.textures.values())e.destroy();this.textures.clear(),this.retryAt.clear(),this.lastKey="",this.device=null,this.invalidate=()=>{}}async loadTile(e,n){const i=yr(e),r=this.tileData,s=Array.isArray(r)?r[(i.x+i.y)%r.length]:r;if(typeof s=="function"){const c=await s(i,n);return n.throwIfAborted(),this.retryAt.delete(e),c}const o=s.replace("{z}",String(i.z)).replace("{x}",String(i.x)).replace("{y}",String(i.y)),a=await Zn(o,n);return this.retryAt.delete(e),a}onTileError(e,n){this.retryAt.set(e,Date.now()+5e3);const i=setTimeout(()=>{this.retryTimers.delete(e),this.invalidate()},5e3);this.retryTimers.set(e,i),console.warn("[l7] Raster tile load failed:",e,n)}loadedAncestor(e,n){for(let i=e.z;i>=Math.min(n,e.z);i--){const r=In(e,i);if(this.source.get(Ce(r)))return r}}syncModels(e,n,i){const r=new Set,s=new Set;for(const{tile:o,source:a}of n){const c=Ce(a),l=`${i}:${Ce(o)}:${c}`;if(r.add(l),s.add(c),!this.models.has(l)){let u=this.textures.get(c);u||(u=ry(e,`${this.id}-${c}-texture`,this.source.get(c)).transferOwnershipTo(null),this.textures.set(c,u)),this.models.set(l,this.createModel(e,o,u,a.z,l,i))}}for(const[o,a]of this.models)r.has(o)||(a.resources.destroy(),this.models.delete(o));for(const[o,a]of this.textures)s.has(o)||(a.destroy(),this.textures.delete(o))}createModel(e,n,i,r,s,o){const a=new Ye;try{const c=CI(n,o,r);return{model:sy(e,a,`${this.id}-${s}`,c,i,MI),resources:a}}catch(c){throw a.destroy(),c}}}const RE=`
in vec3 a_pos;
in vec2 a_uv;
uniform float u_elevation_scale;
uniform float u_reference_elevation;
out vec3 v_world;
out vec2 v_uv;
#ifdef TERRAIN_TILE
in vec2 a_slope;
uniform vec2 u_tile_origin;
uniform mat4 u_tile_matrix;
out vec3 v_normal;
#endif
${Mt}
void main(void) {
  float elevation = (a_pos.z - u_reference_elevation) * u_elevation_scale;
#ifdef TERRAIN_TILE
  if (u_projection == 2.0) {
    vec2 world = a_pos.xy + u_tile_origin;
    vec2 pos = vec2((world.x / 512.0 - 0.5) * 360.0, degrees(atan(sinh((world.y / 512.0 - 0.5) * 6.283185307179586))));
    vec3 radial = globeNormal(pos);
    vec3 east = vec3(-sin(radians(pos.x)), cos(radians(pos.x)), 0.0);
    vec3 north = cross(radial, east);
    float units = 512.0 * u_units_per_meter / (6.283185307179586 * cos(radians(pos.y)));
    v_world = radial * (1.0 + a_pos.z * u_elevation_scale * u_units_per_meter);
    v_normal = radial + (east * a_slope.x + north * a_slope.y) * units * u_elevation_scale;
    gl_Position = u_view_projection * vec4(v_world, 1.0);
    if (u_mercator_weight > 0.0) {
      gl_Position = mixProjection(gl_Position, u_tile_matrix * vec4(a_pos.xy, elevation * u_mercator_units_per_meter, 1.0));
      v_normal = mix(v_normal, vec3(a_slope * u_elevation_scale * u_mercator_units_per_meter, 1.0), u_mercator_weight);
    }
  } else {
    v_world = vec3(a_pos.xy, elevation * u_units_per_meter);
    v_normal = vec3(a_slope * u_elevation_scale * u_units_per_meter, 1.0);
    gl_Position = u_tile_matrix * vec4(v_world, 1.0);
  }
#else
  v_world = worldPosition(a_pos.xy, elevation);
  gl_Position = projectPosition(a_pos.xy, elevation);
#endif
  v_uv = a_uv;
}
`,PE=`
precision highp float;
in vec3 v_world;
in vec2 v_uv;
#ifdef TERRAIN_TILE
in vec3 v_normal;
#endif
uniform vec4 u_color;
uniform sampler2D u_image;
uniform float u_has_image;
uniform float u_lighting;
out vec4 fragColor;
void main(void) {
#ifdef TERRAIN_TILE
  vec3 normal = normalize(v_normal);
#else
  vec3 normal = normalize(cross(dFdx(v_world), dFdy(v_world)));
#endif
  float light = 0.55 + 0.45 * abs(dot(normal, normalize(vec3(-0.4, 0.6, 1.0))));
  vec4 imageColor = texture(u_image, v_uv);
  vec4 base = mix(u_color, vec4(imageColor.rgb, imageColor.a * u_color.a), u_has_image);
  fragColor = vec4(base.rgb * mix(1.0, light, u_lighting), base.a);
}
`;function Ty(t,e,n,i,r,s=!0){const o=`#version 300 es
${i.slopes?`#define TERRAIN_TILE
`:""}`,a=e.add(t.createTexture({id:`${n}-image`,data:r&&"pixels"in r?Uint8Array.from(r.pixels):r??new Uint8Array([255,255,255,255]),width:r?.width??1,height:r?.height??1,sampler:{magFilter:"linear",minFilter:"linear"}}));return e.add(new Ge(t,{id:n,vs:o+RE,fs:o+PE,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},...i.slopes?[{name:"a_slope",stepMode:"vertex",format:"float32x2"}]:[]],vertexCount:i.positions.length/3,indexCount:i.indices?.length,indexBuffer:i.indices&&e.add(t.createBuffer({usage:H.INDEX,data:i.indices})),attributes:{a_pos:e.add(t.createBuffer({data:i.positions})),a_uv:e.add(t.createBuffer({data:i.uvs})),...i.slopes&&{a_slope:e.add(t.createBuffer({data:i.slopes}))}},bindings:{u_image:a},parameters:{...at,depthWriteEnabled:s,depthCompare:"less-equal"}}))}function Ay(t,e,n,i,r,s,o=0,a=1,c){t.props.uniforms={...gt(n),...c&&{u_tile_origin:c.origin},...c?.matrix&&{u_tile_matrix:c.matrix},u_elevation_scale:i,u_reference_elevation:o,u_lighting:a,u_color:r,u_has_image:s?1:0},t.draw(e)}const Ne=32,He=Ne+3;function NE(){const t=new Float32Array(He*He*2),e=new Uint16Array((He-1)**2*6);let n=0;for(let i=0;i<He;i++)for(let r=0;r<He;r++){const s=i*He+r;t[s*2]=Math.max(0,Math.min(Ne,r-1))/Ne,t[s*2+1]=Math.max(0,Math.min(Ne,i-1))/Ne,!(i===He-1||r===He-1)&&(e.set([s,s+1,s+He+1,s,s+He+1,s+He],n),n+=6)}return{uvs:t,indices:e}}const BE=NE();function Cy({z:t,x:e,y:n}){const i=512/2**t;return[e*i,512-n*i]}function OE(t,e){const[n,i]=Cy(e),r=t.slice();for(let s=0;s<4;s++)r[12+s]+=t[s]*n+t[4+s]*i;return r}function FE(t,e,n){const i=e*Ne,r=n*Ne,s=Math.min(Math.floor(i),Ne-1),o=Math.min(Math.floor(r),Ne-1),a=i-s,c=r-o,l=o*(Ne+1)+s,u=t[l],f=t[l+Ne+2];return a>=c?(1-a)*u+(a-c)*t[l+1]+c*f:(1-c)*u+(c-a)*t[l+Ne+1]+a*f}function DE({data:t,width:e,height:n}){const i=new Float32Array((Ne+1)**2),r=(s,o)=>{const a=(o*e+s)*4;return t[a]*256+t[a+1]+t[a+2]/256-32768};for(let s=0;s<=Ne;s++){const o=Math.max(0,Math.min(n-1,s/Ne*n-.5)),a=Math.floor(o),c=Math.min(n-1,a+1),l=o-a;for(let u=0;u<=Ne;u++){const f=Math.max(0,Math.min(e-1,u/Ne*e-.5)),h=Math.floor(f),d=Math.min(e-1,h+1),p=f-h,m=r(h,a)*(1-p)+r(d,a)*p,g=r(h,c)*(1-p)+r(d,c)*p;i[s*(Ne+1)+u]=m*(1-l)+g*l}}return i}function UE(t,e){const n=new Float32Array(He*He*3),i=new Float32Array(He*He*2),r=512/2**t.z,s=r/Ne,o=Math.max(30,16e4/2**t.z),a=(c,l)=>e[l*(Ne+1)+c];for(let c=0;c<He;c++){const l=Math.max(0,Math.min(Ne,c-1)),u=l/Ne,f=Math.max(0,l-1),h=Math.min(Ne,l+1);for(let d=0;d<He;d++){const p=Math.max(0,Math.min(Ne,d-1)),m=p/Ne,g=Math.max(0,p-1),b=Math.min(Ne,p+1),v=c*He+d,y=c===0||d===0||c===He-1||d===He-1;n[v*3]=m*r,n[v*3+1]=-u*r,n[v*3+2]=a(p,l)-(y?o:0),i[v*2]=(a(g,l)-a(b,l))/((b-g)*s),i[v*2+1]=(a(p,h)-a(p,f))/((h-f)*s)}}return{positions:n,slopes:i,...BE}}function VE(t,e){const n=new Map;for(let i of t)for(;;){if(e(Ce(i))){n.set(Ce(i),i);break}if(i.z===0)break;i=In(i,i.z-1)}return[...n.values()].filter(i=>{for(;i.z>0;)if(i=In(i,i.z-1),n.has(Ce(i)))return!1;return!0})}const fd=128,kE=3;class $E{constructor(e){this.options=e,this.pickable=!1,this.models=new Map,this.retries=new Map,this.requests=new Set,this.tileKey="",this.displayed=[],this.viewport=null,this.referenceElevation=0,this.renderedScale=0,this.selectionDirty=!0,this.context=null,this.demContext=null,this.uploadFrame=null,this.id=je(e,"terrain-tile-layer"),this.visible=We(e),this.elevationScale=e.elevationScale??1;const[n,i,r,s]=Et(e.fill??"#6c9f5d");this.color=[n,i,r,s*Ze(e)],this.source=new du({maxCacheSize:128,maxConcurrentRequests:8,cancelInvisibleRequests:!0,load:(o,a)=>this.loadTile(yr(o),a),invalidate:()=>this.context?.invalidate(),onError:o=>{this.retries.set(o,setTimeout(()=>{this.retries.delete(o),this.context?.invalidate()},5e3))}})}build(e){this.context=e,this.uploadFrame=new Tl(()=>{this.prepareModels(e.device),e.invalidate()})}setElevationScale(e){e!==this.elevationScale&&(this.elevationScale=e,this.context?.invalidate())}draw(e,n){if(!this.context)return;const i=n instanceof Ft?n:void 0;this.viewport=n instanceof sn?n:null;const r=this.viewport??i?.mercator,s=this.options.maxTileZoom??15,o=i?ay(i,s):r?Eo(r,s,!0,96,1):[],a=i?.isFlying??!1,c=`${a}:${o.map(Ce).join("|")}`;if(c!==this.tileKey){const h=r?.centerWorld??(i&&ft(i.unproject([n.width/2,n.height/2])));this.updateRequests(o,c,h,a)}if(!i&&!r)return;for(const h of this.requests)this.retries.has(h)||this.source.ensure(h);for(const h of this.requests)if(!(this.models.has(h)||!this.source.has(h))){this.uploadFrame?.invalidate();break}if(this.selectionDirty){this.displayed=VE(o,h=>this.models.has(Ce(Vn(yr(h))))),this.selectionDirty=!1;for(const h of this.displayed){const d=Ce(Vn(h)),p=this.models.get(d);this.models.delete(d),this.models.set(d,p)}}const l=r&&this.options.centerOnTerrain&&this.elevationScale!==0?this.elevationAtWorld(r.centerWorld[0],r.centerWorld[1])??0:0;this.referenceElevation=l,this.renderedScale=this.elevationScale;const u=Math.min(1,Math.abs(this.elevationScale)),f=r&&this.options.centerOnTerrain&&u>0?r.terrainViewProjectionMatrix():r?.viewProjectionMatrix;for(const h of this.displayed){const{model:d}=this.models.get(Ce(Vn(h)));Ay(d,e,n,this.elevationScale,this.color,!!this.options.image,l,u,{origin:Cy(h),matrix:f&&OE(f,h)})}if(this.models.size>fd){const h=new Set(this.displayed.map(d=>Ce(Vn(d))));for(const[d,p]of this.models){if(this.models.size<=fd)break;this.requests.has(d)||h.has(d)||(p.resources.destroy(),this.models.delete(d))}}}queryElevation([e,n]){const[i,r]=ft([e,Math.max(-Jt,Math.min(Jt,n))]);return this.elevationAtWorld(i,r,!0)}projectOnTerrain(e,n=0){if(!this.viewport)return null;const i=this.queryElevation(e);if(i===null)return null;const r=(i-this.referenceElevation)*this.renderedScale+n,[s,o]=this.viewport.project(e,r);return[s/this.viewport.dpr,o/this.viewport.dpr]}elevationAtWorld(e,n,i=!1){for(const r of this.displayed){const s=2**r.z,o=e*s/512,a=o-r.x+(i?Math.round((r.x+.5-o)/s)*s:0),c=(1-n/512)*s-r.y;if(!(a<0||a>1||c<0||c>1))return FE(this.models.get(Ce(Vn(r))).elevations,a,c)}return null}pick(){return null}destroy(){this.viewport=null,this.context=null,this.demContext=null,this.uploadFrame?.destroy(),this.uploadFrame=null,this.requests.clear(),this.tileKey="",this.displayed=[],this.selectionDirty=!0,this.source.clear();for(const e of this.retries.values())clearTimeout(e);this.retries.clear();for(const{resources:e}of this.models.values())e.destroy();this.models.clear()}updateRequests(e,n,i,r){this.tileKey=n,this.selectionDirty=!0,this.requests.clear();const s=e[0]?.z??0;if(i){const a=i[0]*2**s/512,c=(1-i[1]/512)*2**s,l=({x:u,y:f})=>(u+.5-a)**2+(f+.5-c)**2;e.sort((u,f)=>l(u)-l(f))}const o=r?[0,Math.max(0,s-3)]:[0,Math.max(0,s-3),Math.max(0,s-1),s];for(const a of new Set(o))for(const c of e){const l=In(c,a);this.requests.add(Ce(Vn(l)))}this.source.setVisible(this.requests);for(const[a,c]of this.retries)this.requests.has(a)||(clearTimeout(c),this.retries.delete(a))}async loadTile(e,n){const i=o=>o.replace("{z}",String(e.z)).replace("{x}",String(e.x)).replace("{y}",String(e.y)),r=new AbortController,s=()=>r.abort();n.addEventListener("abort",s,{once:!0});try{const[o,a]=await Promise.all([Zn(i(this.options.data),r.signal),this.options.image?Zn(i(this.options.image),r.signal):void 0]);n.throwIfAborted();const c=this.demContext??=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),{naturalWidth:l,naturalHeight:u}=o;return c.canvas.width!==l&&(c.canvas.width=l),c.canvas.height!==u&&(c.canvas.height=u),c.clearRect(0,0,l,u),c.drawImage(o,0,0),{elevations:DE(c.getImageData(0,0,l,u)),image:a}}finally{n.removeEventListener("abort",s),r.abort()}}prepareModels(e){let n=0;for(const i of this.requests){if(this.models.has(i)||!this.source.has(i))continue;if(n===kE)break;const r=this.source.get(i),s=new Ye;try{const o=UE(yr(i),r.elevations),a=Ty(e,s,`${this.id}-${i}`,o,r.image,this.options.depthWrite);this.models.set(i,{model:a,resources:s,elevations:r.elevations}),this.selectionDirty=!0,n++}catch(o){throw s.destroy(),o}}}}class GE{constructor(e){this.children=[],this.tileChildren=new Map,this.displayed=[],this.featureStates=new Map,this.featureHighlights=new Map,this.context=null,this.lastKey="",this.id=je(e,"mvt-layer"),this.visible=We(e),this.pickable=Ut(e),this.onHover=e.onHover,this.onClick=e.onClick,this.tileData=e.data,this.sourceLayers=e.sourceLayer?Array.isArray(e.sourceLayer)?e.sourceLayer:[e.sourceLayer]:void 0,this.minZoom=e.minTileZoom??0,this.maxZoom=e.maxTileZoom??20,this.options=e;const n=[e.pointRadius,e.pointFill,e.lineStrokeWidth,e.lineStroke,e.polygonFill,e.polygonStroke,e.polygonStrokeWidth];this.batchStyles=n.some(i=>typeof i=="function"||typeof i=="object"&&"field"in i),this.source=new du({maxCacheSize:e.maxCacheSize??64,cancelInvisibleRequests:!0,load:(i,r)=>this.loadTile(i,r),invalidate:()=>this.context?.invalidate(),onError:(i,r)=>console.warn("[l7] MVT tile load failed:",i,r)})}build(e){this.context=e}draw(e,n){const i=this.context;if(!i)return;const r=n,s=Math.max(0,r.zoom)<this.minZoom?[]:Eo(r,this.maxZoom),o=s.map(Ce),a=this.selectTiles(s);this.source.setVisible([...o,...a.map(Ce)]);for(const l of o)this.source.ensure(l);const c=a.map(Ce).join("|");c!==this.lastKey&&(this.syncChildren({...i,viewport:n},a),this.displayed=a,this.lastKey=c);for(const l of this.children)l.layer.draw(e,n)}pick(e,n){for(let i=this.children.length-1;i>=0;i--){const r=this.children[i],s=r.layer.pick(e,n);if(s!==null)return r.offset+s}return null}getFeatureProperties(e){for(const n of this.children)if(e>=n.offset&&e<n.offset+n.data.length)return Wr(n.data,e-n.offset);return null}getFeatureId(e){const n=this.children.find(({offset:i,data:r})=>e>=i&&e<i+r.length);return n?.data.featureIds?.[e-n.offset]}setFeatureStates(e){this.setStates(e,!1)}setFeatureHighlights(e){this.setStates(e,!0)}setStates(e,n){const i=n?this.featureHighlights:this.featureStates,r=new Map;for(const[s,o]of e){if(typeof s!="string")continue;const a=o&&{...o,fill:Array.isArray(o.fill)?[...o.fill]:o.fill,stroke:Array.isArray(o.stroke)?[...o.stroke]:o.stroke};a?i.set(s,a):i.delete(s),r.set(s,a)}for(const{layer:s}of this.children)n?s.setFeatureHighlights(r):s.setFeatureStates(r)}destroy(){this.source.clear(),this.featureStates.clear(),this.featureHighlights.clear();for(const e of this.children)e.layer.destroy();this.children=[],this.tileChildren.clear(),this.displayed=[],this.lastKey="",this.context=null}async loadTile(e,n){const i=yr(e),r=this.tileData;let s;if(typeof r=="function")s=await r(i,n);else{const o=r.replace("{z}",String(i.z)).replace("{x}",String(i.x)).replace("{y}",String(i.y)),a=await fetch(o,{signal:n});V(a.ok,`HTTP ${a.status} ${a.statusText}`),s=await a.arrayBuffer()}return n.throwIfAborted(),s===null?{points:[],lines:[],polygons:[]}:gI(s instanceof Uint8Array?s:new Uint8Array(s),i,this.sourceLayers,this.options.promoteId)}selectTiles(e){const n=new Map,i=Math.max(0,Math.floor(this.minZoom));for(const r of e){let s=r;for(;s.z>i&&!this.source.has(Ce(s));)s=In(s,s.z-1);const o=Ce(s);if(this.source.has(o))n.set(o,s);else for(const a of this.displayed)a.z>r.z&&Ce(In(a,r.z))===Ce(r)&&n.set(Ce(a),a)}return[...n.values()].filter(r=>{for(;r.z>i;)if(r=In(r,r.z-1),n.has(Ce(r)))return!1;return!0})}syncChildren(e,n){if(this.batchStyles){const r={points:[],lines:[],polygons:[]};for(const s of n){const o=this.source.get(Ce(s));r.points.push(...o.points),r.lines.push(...o.lines),r.polygons.push(...o.polygons)}for(const s of this.children)s.layer.destroy();this.children=this.buildChildren(e,r,this.id)}else{const r=new Set(n.map(Ce));for(const[s,o]of this.tileChildren)if(!r.has(s)){for(const a of o)a.layer.destroy();this.tileChildren.delete(s)}this.children=n.flatMap(s=>{const o=Ce(s);let a=this.tileChildren.get(o);return a||(a=this.buildChildren(e,this.source.get(o),`${this.id}-${o}`),this.tileChildren.set(o,a)),a}).sort((s,o)=>s.order-o.order)}let i=0;for(const r of this.children)r.offset=i,i+=r.data.length}buildChildren(e,n,i){const r=[],{opacity:s}=this.options,o={opacity:s,pickable:this.pickable},{polygons:a,lines:c,points:l}=n;if(a.length){const u=Si({type:"FeatureCollection",features:a}),f=new Sy(u,{...o,id:`${i}-polygons`,fill:this.options.polygonFill??"#6f8faf",stroke:this.options.polygonStroke,strokeWidth:this.options.polygonStrokeWidth});r.push({layer:f,data:u,offset:0,order:0})}if(c.length){const u=Si({type:"FeatureCollection",features:c}),f=new Lo(u,{...o,id:`${i}-lines`,strokeWidth:this.options.lineStrokeWidth??1,stroke:this.options.lineStroke??"#667788"});r.push({layer:f,data:u,offset:0,order:1})}if(l.length){const u=Si({type:"FeatureCollection",features:l}),f=new uy(u,{...o,id:`${i}-points`,radius:this.options.pointRadius??3,fill:this.options.pointFill??"#3873d9"});r.push({layer:f,data:u,offset:0,order:2})}try{for(const{layer:u}of r)u.setFeatureStates(this.featureStates),u.setFeatureHighlights(this.featureHighlights),u.build(e)}catch(u){for(const f of r)f.layer.destroy();throw u}return r}}class zE{constructor(e){this.pickable=!1,this.resources=new Ye,this.device=null,this.globe=!1,this.model=null,this.image=null,this.raster=null,this.id=je(e,"cog-layer"),this.visible=We(e),this.input=e.data,this.maxSize=e.maxSize??2048,this.bounds=e.bounds,this.opacity=Ze(e),this.analysis=e.analysis??(typeof this.input!="string"&&"bands"in this.input?{operation:"band",bands:[0]}:void 0)}async build({device:e,viewport:n},i){this.destroy();const{analysis:r,input:s}=this;let o=null,a;if(r){if(typeof s=="string")o=await Z2(s,this.maxSize,r.bands,i);else if("bands"in s){const c=r.bands.map(l=>s.bands[l]);V(c.every(Boolean),"Raster analysis band index is out of range"),o={...s,bands:c}}else V(!1,"Raster analysis requires a COG URL or raw band data");a=Q2(o,r)}else a=typeof s=="string"?await Y2(s,this.maxSize,i):s;i?.throwIfAborted(),this.bounds&&(a={...a,bounds:this.bounds}),this.device=e,this.image=a,this.raster=o,this.buildModel(e,a,n.projection==="globe")}buildModel(e,n,i){this.resources.destroy(),this.globe=i;const r=oo(ty(n.bounds),i?64:1);this.model=iy(e,this.resources,this.id,r,n)}draw(e,n){const i=n.projection==="globe";this.device&&this.image&&i!==this.globe&&this.buildModel(this.device,this.image,i),this.model&&fu(this.model,e,n,this.opacity)}pick(){return null}queryPixel([e,n]){if(!this.image)return null;const{bounds:[i,r,s,o],width:a,height:c,pixels:l}=this.image,u=e>=i&&e<=s?e:e-360*Math.round((e-(i+s)/2)/360);if(!(u>=i&&u<=s&&n>=r&&n<=o))return null;const f=Math.min(a-1,Math.floor(a*(u-i)/(s-i))),h=Math.min(c-1,Math.floor(c*(o-n)/(o-r))),d=h*a+f,p=d*4,m=[l[p],l[p+1],l[p+2],l[p+3]];if(!this.raster||!this.analysis)return{column:f,row:h,rgba:m};const g=this.raster.bands.map(v=>v[d]),b=J0(this.analysis.operation,g[0],g[1],this.raster.noData);return{column:f,row:h,rgba:m,bands:g,value:b}}destroy(){this.resources.destroy(),this.device=null,this.model=null,this.image=null,this.raster=null}}function HE(t,e,n,i,r,s,o,a){if(t.length<2)return!1;const c=f=>f-o*Math.floor(f/o);let l=i.project(t[0]),u=i.projectDepth?.(t[0])??0;for(let f=1;f<t.length;f++){const h=i.project(t[f]),d=i.projectDepth?.(t[f])??0,p=h[0]-l[0],m=h[1]-l[1],g=Math.hypot(p,m);if(g>0&&!xi(t[f-1],t[f],i)){const b=n[0]-l[0],v=n[1]-l[1],y=(b*p+v*m)/g,_=(b*m-v*p)/g,x=Math.max(0,Math.min(1,y/g)),w=C=>C*C+_*_<=r*r;if((y<0?f===1&&w(y):y>g?f===t.length-1&&w(y-g):Math.abs(_)<=r)&&u+(d-u)*x<=1){const C=e[f-1],L=e[f]-C,P=Math.max(L,1e-6),N=(s-C)/P,O=y-N*g;if(N>=0&&N<=1&&O>0){if(w(O))return!0}else{const B=(c(s-C)-a)/P,G=y-B*g;if(B>=0&&B<1&&G<r){if(G>=0||w(G))return!0}else if(c(s-C-x*L)<=a)return!0}}}l=h,u=d}return!1}const jE=new Float32Array([0,-1,1,-1,0,1,1,-1,1,1,0,1]),WE=`#version 300 es
in vec2 a_previous;
in vec2 a_start;
in vec2 a_end;
in vec2 a_next;
in vec2 a_corner;
in vec4 a_color;
in float a_width;
in float a_start_time;
in float a_end_time;
in float a_start_cap;
in float a_end_cap;
out vec4 v_color;
out vec2 v_screen_position;
flat out vec2 v_segment_start;
flat out vec2 v_segment_direction;
flat out float v_segment_length;
flat out float v_segment_radius;
flat out float v_segment_start_time;
flat out float v_segment_end_time;
flat out float v_start_cap;
flat out float v_end_cap;
${Mt}
${fy}

vec2 joinOffset(vec2 incoming, vec2 outgoing, float side, float radius) {
  vec2 incomingNormal = vec2(incoming.y, -incoming.x);
  vec2 outgoingNormal = vec2(outgoing.y, -outgoing.x);
  vec2 sum = incomingNormal + outgoingNormal;
  vec2 miter = length(sum) > 1e-6 ? normalize(sum) : outgoingNormal;
  float scale = radius / max(abs(dot(miter, outgoingNormal)), 0.25);
  return miter * side * scale;
}

void main(void) {
  if (crossesWrapCut(a_start, a_end)) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
  vec3 startScreen = projectToScreen(a_start);
  vec3 endScreen = projectToScreen(a_end);
  vec2 s = startScreen.xy;
  vec2 e = endScreen.xy;
  vec2 previous = projectToScreen(a_previous).xy;
  vec2 next = projectToScreen(a_next).xy;
  vec2 dir = e - s;
  float lengthPx = length(dir);
  vec2 unitDir = dir / max(lengthPx, 1e-6);
  vec2 incomingVector = s - previous;
  vec2 outgoingVector = next - e;
  vec2 incoming = a_start_cap > 0.5 || crossesWrapCut(a_previous, a_start)
    ? unitDir
    : normalize(incomingVector);
  vec2 outgoing = a_end_cap > 0.5 || crossesWrapCut(a_end, a_next)
    ? unitDir
    : normalize(outgoingVector);
  float radius = a_width * 0.5 * u_dpr;
  float startCap = a_start_cap;
  float endCap = a_end_cap;
  float start = -radius * startCap;
  float end = lengthPx + radius * endCap;
  float along = mix(start, end, a_corner.x);
  vec2 startOffset = joinOffset(incoming, unitDir, a_corner.y, radius);
  vec2 endOffset = joinOffset(unitDir, outgoing, a_corner.y, radius);
  vec2 pos = s + unitDir * along + mix(startOffset, endOffset, a_corner.x);
  gl_Position = screenToNdc(vec3(pos, mix(startScreen.z, endScreen.z, a_corner.x)));
  v_color = a_color;
  v_screen_position = pos;
  v_segment_start = s;
  v_segment_direction = unitDir;
  v_segment_length = lengthPx;
  v_segment_radius = radius;
  v_segment_start_time = a_start_time;
  v_segment_end_time = a_end_time;
  v_start_cap = startCap;
  v_end_cap = endCap;
}
`,KE=`#version 300 es
precision highp float;
in vec4 v_color;
in vec2 v_screen_position;
flat in vec2 v_segment_start;
flat in vec2 v_segment_direction;
flat in float v_segment_length;
flat in float v_segment_radius;
flat in float v_segment_start_time;
flat in float v_segment_end_time;
flat in float v_start_cap;
flat in float v_end_cap;
uniform float u_current_time;
uniform float u_loop_length;
uniform float u_trail_length;
out vec4 fragColor;
const float MIN_TRAIL_ALPHA = 0.15;
void main(void) {
  vec2 relative = v_screen_position - v_segment_start;
  float along = dot(relative, v_segment_direction);
  float across = dot(relative, vec2(v_segment_direction.y, -v_segment_direction.x));
  if (v_start_cap > 0.5 && along < 0.0 &&
      along * along + across * across > v_segment_radius * v_segment_radius) discard;
  float endDistance = along - v_segment_length;
  if (v_end_cap > 0.5 && endDistance > 0.0 &&
      endDistance * endDistance + across * across > v_segment_radius * v_segment_radius) discard;
  float progress = clamp(along / max(v_segment_length, 1e-6), 0.0, 1.0);
  float time = mix(v_segment_start_time, v_segment_end_time, progress);
  float segmentDuration = max(v_segment_end_time - v_segment_start_time, 1e-6);
  float headProgress = (u_current_time - v_segment_start_time) / segmentDuration;
  if (headProgress >= 0.0 && headProgress <= 1.0) {
    float headDistance = along - headProgress * v_segment_length;
    if (headDistance > 0.0) {
      if (headDistance * headDistance + across * across >
          v_segment_radius * v_segment_radius) discard;
      fragColor = v_color;
      return;
    }
  }
  float startAge = mod(
    u_current_time - v_segment_start_time + u_loop_length,
    u_loop_length
  );
  float tailProgress = (startAge - u_trail_length) / segmentDuration;
  if (tailProgress >= 0.0 && tailProgress < 1.0) {
    float capAlong = along - tailProgress * v_segment_length;
    if (capAlong < v_segment_radius) {
      if (capAlong < 0.0 && capAlong * capAlong + across * across >
          v_segment_radius * v_segment_radius) discard;
      fragColor = vec4(v_color.rgb, v_color.a * MIN_TRAIL_ALPHA);
      return;
    }
  }
  float age = mod(u_current_time - time + u_loop_length, u_loop_length);
  if (age > u_trail_length) discard;
  float fade = mix(MIN_TRAIL_ALPHA, 1.0, 1.0 - age / u_trail_length);
  fragColor = vec4(v_color.rgb, v_color.a * fade);
}
`;class qE{constructor(e,n={}){this.device=null,this.globe=!1,this.startedAt=performance.now(),this.resources=new Ye,this.model=null,this.invalidate=()=>{},this.id=je(n,"trips-layer"),this.data=e,this.visible=We(n),this.pickable=Ut(n),this.onHover=n.onHover,this.onClick=n.onClick,this.sourcePaths=P0(e),this.paths=this.sourcePaths,this.widths=Xe(e,n.strokeWidth??2),this.featureColors=mn(e,n.stroke??"#47a3ff",Ze(n)),this.timestamps=zt(e,n.timestamps??{field:"timestamps",fallback:[]}).map(nI),this.pathTimes=this.timestamps;let i=1/0,r=-1/0;for(let s=0;s<this.paths.length;s++){V(this.paths[s].length===1,"TripsLayer only supports LineString geometry");const o=this.paths[s][0],a=this.timestamps[s];V(a.length===o.length,"trips.timestamps must match the number of path points");for(const c of a)i=Math.min(i,c),r=Math.max(r,c)}this.minTime=i,this.loopLength=Math.max(r-i,1e-6),this.trailLength=n.trailDuration??this.loopLength*.2,this.speed=n.speed??1,this.manualTime=n.currentTime}setTime(e){this.manualTime=e,this.invalidate()}build({device:e,viewport:n,invalidate:i}){this.invalidate=i,this.device=e,this.buildModel(e,n.projection==="globe")}buildModel(e,n){this.resources.destroy(),this.model=null,this.globe=n;const i=this.timestamps.slice();this.paths=n?this.sourcePaths.map(([g],b)=>{if(g.length<2)return[g];const v=[],y=this.timestamps[b],_=[];for(let x=1;x<g.length;x++)V0(g[x-1],g[x],(w,T)=>{v.push(w),_.push(y[x-1]+(y[x]-y[x-1])*T)});return v.push(g[g.length-1]),_.push(y[y.length-1]),i[b]=_,[v]}):this.sourcePaths,this.pathTimes=i;const r=this.paths.reduce((g,[b])=>g+Math.max(0,b.length-1),0);if(r===0)return;const s=new Float32Array(r*2),o=new Float32Array(r*2),a=new Float32Array(r*2),c=new Float32Array(r*2),l=new Float32Array(r*4),u=new Float32Array(r),f=new Float32Array(r),h=new Float32Array(r),d=new Float32Array(r),p=new Float32Array(r);let m=0;for(let g=0;g<this.paths.length;g++){const b=this.paths[g][0],v=i[g];for(let y=0;y<b.length-1;y++)s.set(b[Math.max(0,y-1)],m*2),o.set(b[y],m*2),a.set(b[y+1],m*2),c.set(b[Math.min(b.length-1,y+2)],m*2),l.set(this.featureColors.subarray(g*4,g*4+4),m*4),u[m]=this.widths[g],f[m]=v[y],h[m]=v[y+1],d[m]=y===0?1:0,p[m]=y===b.length-2?1:0,m++}this.model=this.resources.add(new Ge(e,{id:this.id,vs:WE,fs:KE,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_previous",stepMode:"instance",format:"float32x2"},{name:"a_start",stepMode:"instance",format:"float32x2"},{name:"a_end",stepMode:"instance",format:"float32x2"},{name:"a_next",stepMode:"instance",format:"float32x2"},{name:"a_corner",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_width",stepMode:"instance",format:"float32"},{name:"a_start_time",stepMode:"instance",format:"float32"},{name:"a_end_time",stepMode:"instance",format:"float32"},{name:"a_start_cap",stepMode:"instance",format:"float32"},{name:"a_end_cap",stepMode:"instance",format:"float32"}],vertexCount:6,instanceCount:r,attributes:{a_previous:this.resources.add(e.createBuffer({data:s})),a_start:this.resources.add(e.createBuffer({data:o})),a_end:this.resources.add(e.createBuffer({data:a})),a_next:this.resources.add(e.createBuffer({data:c})),a_corner:this.resources.add(e.createBuffer({data:jE})),a_color:this.resources.add(e.createBuffer({data:l})),a_width:this.resources.add(e.createBuffer({data:u})),a_start_time:this.resources.add(e.createBuffer({data:f})),a_end_time:this.resources.add(e.createBuffer({data:h})),a_start_cap:this.resources.add(e.createBuffer({data:d})),a_end_cap:this.resources.add(e.createBuffer({data:p}))},parameters:at}))}draw(e,n){const i=n.projection==="globe";if(this.device&&i!==this.globe&&this.buildModel(this.device,i),!this.model)return;const r=(performance.now()-this.startedAt)/1e3*this.speed,s=this.manualTime??this.minTime+r%this.loopLength;this.renderedTime=s;const o={...gt(n),u_current_time:s,u_loop_length:this.loopLength,u_trail_length:Math.max(this.trailLength,1e-6)};this.model.props.uniforms=o,this.model.draw(e),this.manualTime===void 0&&this.invalidate()}pick(e,n){if(this.renderedTime===void 0)return null;for(let i=this.paths.length-1;i>=0;i--){if(this.featureColors[i*4+3]===0)continue;const r=this.widths[i]*n.dpr/2;if(HE(this.paths[i][0],this.pathTimes[i],e,n,r,this.renderedTime,this.loopLength,Math.max(this.trailLength,1e-6)))return i}return null}destroy(){this.resources.destroy(),this.device=null,this.model=null,this.renderedTime=void 0,this.invalidate=()=>{}}}const XE=`#version 300 es
in vec2 a_pos;
in float a_elevation;
in float a_radius;
in vec4 a_color;
in vec3 a_corner;
in float a_shade;
out vec4 v_color;
${Mt}
void main(void) {
  gl_Position = projectOffset(a_pos, vec3(a_corner.xy * a_radius, a_corner.z * a_elevation));
  v_color = vec4(a_color.rgb * a_shade, a_color.a);
}
`,YE=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;class ZE{constructor(e,n={}){this.resources=new Ye,this.geometry=eI(),this.model=null,this.id=je(n,"column-layer"),this.data=e,this.visible=We(n),this.pickable=Ut(n),this.onHover=n.onHover,this.onClick=n.onClick,this.positions=On(e),this.elevations=Xe(e,n.elevation??100),this.radii=Xe(e,n.radius??50),this.colors=mn(e,n.fill??"#1890ff",Ze(n))}build({device:e}){if(this.positions.length===0)return;this.resources.destroy();const n=this.geometry;this.model=this.resources.add(new Ge(e,{id:this.id,vs:XE,fs:YE,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_pos",stepMode:"instance",format:"float32x2"},{name:"a_elevation",stepMode:"instance",format:"float32"},{name:"a_radius",stepMode:"instance",format:"float32"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_corner",stepMode:"vertex",format:"float32x3"},{name:"a_shade",stepMode:"vertex",format:"float32"}],vertexCount:n.shades.length,instanceCount:this.data.length,attributes:{a_pos:this.resources.add(e.createBuffer({data:this.positions})),a_elevation:this.resources.add(e.createBuffer({data:this.elevations})),a_radius:this.resources.add(e.createBuffer({data:this.radii})),a_color:this.resources.add(e.createBuffer({data:this.colors})),a_corner:this.resources.add(e.createBuffer({data:n.corners})),a_shade:this.resources.add(e.createBuffer({data:n.shades}))},parameters:{...at,depthWriteEnabled:!0,depthCompare:"less-equal"}}))}draw(e,n){this.model&&(this.model.props.uniforms=gt(n),this.model.draw(e))}pick(e,n){return this.pickDepth(e,n)?.featureIndex??null}pickDepth(e,n){if(!("viewProjectionMatrix"in n))return null;const i=this.geometry.shades.length;if(this.projectedMesh?.viewport!==n){const c=new Float64Array(this.data.length*i*4),l=this.geometry.corners;for(let u=0;u<this.data.length;u++){const f=[this.positions[u*2],this.positions[u*2+1]],h=this.radii[u];for(let d=0;d<i;d++){const p=d*3;c.set(vy(n,f,l[p+2]*this.elevations[u],l[p]*h,l[p+1]*h),(u*i+d)*4)}}this.projectedMesh={viewport:n,vertices:c}}const{vertices:r}=this.projectedMesh,s=_y(e,n);let o=1/0,a=null;for(let c=this.data.length-1;c>=0;c--){const l=c*i*4;for(let u=0;u<i;u+=3){const f=xy(r,l+u*4,s);f<o&&(o=f,a=c)}}return a===null?null:{featureIndex:a,depth:o}}destroy(){this.resources.destroy(),this.model=null,this.projectedMesh=void 0}}class JE{constructor(e){this.pickable=!1,this.resources=new Ye,this.model=null,this.id=je(e,"terrain-layer"),this.visible=We(e),this.input=e.data,this.elevationScale=e.elevationScale??1,this.maxSize=e.maxSize??128,this.image=e.image;const n=Et(e.fill??"#6c9f5d");this.color=[n[0],n[1],n[2],n[3]*Ze(e)]}async build({device:e},n){this.resources.destroy();const i=typeof this.input=="string"?await J2(this.input,this.maxSize,n):this.input,r=tI(i),s=typeof this.image=="string"?await Zn(this.image,n):this.image;this.model=Ty(e,this.resources,this.id,r,s)}draw(e,n){this.model&&Ay(this.model,e,n,this.elevationScale,this.color,!!this.image)}pick(){return null}destroy(){this.resources.destroy(),this.model=null}}class gu extends Ge{windingPath;instanceMirrored=!1;sharedWinding=!1;skeletonWinding=!1;windingBatchBounds;mirrored=!1;baseline;reflectedParameters;get usesSkin(){return!!this.props.defines.HAS_SKIN}draw(e,n){return this.updateWinding(),super.draw(e,n)}drawIndirect(e,n,i=0,r){return this.updateWinding(),super.drawIndirect(e,n,i,r)}_getDrawParameters(){return this.mirrored?((this.baseline!==this.parameters||!this.reflectedParameters)&&(this.baseline=this.parameters,this.reflectedParameters={...this.parameters,frontFace:this.parameters.frontFace==="cw"?"ccw":"cw"}),this.reflectedParameters):this.parameters}updateWinding(){if(!this.windingPath)return;let e=this.instanceMirrored;const n=this.skeletonWinding||this.userData.gltfAnimatedCrowd?void 0:this.shaderInputs.getUniformValues().pbrProjection?.modelMatrix;if(n&&typeof n=="object"&&"length"in n&&n.length===16){const i=new Q(n).determinant()<0;e=e!==i}else if(!this.sharedWinding)for(const i of this.windingPath)i.matrix.determinant()<0&&(e=!e);this.mirrored!==e&&(this.mirrored=e,this.device.type!=="webgl"&&this._setPipelineNeedsUpdate("front face"))}}function QE(t){const e=new eT,i=t.extensions?.KHR_xmp_json_ld?.packets||[],r=[["asset",[t.asset]],["scene",t.scenes||[]],["node",t.nodes||[]],["mesh",t.meshes||[]],["material",t.materials||[]],["image",t.images||[]],["animation",t.animations||[]]];for(const[s,o]of r)o.forEach((a,c)=>{const l=a?.extensions?.KHR_xmp_json_ld;if(!l)return;const u=l.packet;if(!Number.isInteger(u)||u<0||u>=i.length)throw new Error(`glTF: invalid XMP packet index ${u}`);const f=i[u];if(!f||typeof f!="object"||Array.isArray(f))throw new Error(`glTF: invalid XMP packet ${u}`);e.set(s,c,f)});return e}const Pa="KHR_physics_rigid_bodies";function ai(t){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Expected joint object");return t}function Ts(t,e){for(const n of Object.keys(t))if(!e.includes(n)&&!["extras","name"].includes(n))throw new Error(`Unsupported joint field: ${n}`)}function Lt(t){if(t!==void 0){if(typeof t!="number"||!Number.isFinite(t))throw new Error("Expected joint number");return t}}function As(t){if(t===void 0)return[];if(!Array.isArray(t))throw new Error("Expected joint list");return t}function e3(t,e){const n=t.nodes??[],i=ai(t.extensions?.[Pa]??{}),r=As(i.physicsJoints),s=[],o=[];for(const a of e.keys()){const c=n[a].extensions?.[Pa],l=c===void 0?void 0:ai(c).joint;if(l!==void 0)try{const u=ai(l);Ts(u,["joint","connectedNode","enableCollision"]);const f=Lt(u.joint),h=Lt(u.connectedNode);if(f===void 0||!Number.isInteger(f)||!r[f]||h===void 0)throw new Error("Invalid joint reference");if(u.enableCollision!==void 0&&typeof u.enableCollision!="boolean")throw new Error("Invalid connected collision flag");const d=ai(r[f]);Ts(d,["limits","drives"]);const p=e.get(a),m=e.get(h);if(!p||!m)throw new Error("Joint attachment must be in the selected scene");const g=[],b=[];for(const v of As(d.limits)){const y=ai(v);if(Ts(y,["linearAxes","angularAxes","min","max","stiffness","damping"]),y.linearAxes===void 0==(y.angularAxes===void 0))throw new Error("A limit needs exactly one axis kind");const _=As(y.linearAxes??y.angularAxes).map(x=>{if(typeof x!="number")throw new Error("Invalid limit axis");return x});g.push({axes:_,angular:y.angularAxes!==void 0,minimum:Lt(y.min),maximum:Lt(y.max),stiffness:Lt(y.stiffness),damping:Lt(y.damping)})}for(const v of As(d.drives)){const y=ai(v);if(Ts(y,["type","mode","axis","maxForce","positionTarget","velocityTarget","stiffness","damping"]),!["linear","angular"].includes(String(y.type))||y.mode!=="force"&&y.mode!=="acceleration")throw new Error("Invalid drive type");if(y.positionTarget===void 0!=(y.stiffness===void 0)||y.velocityTarget===void 0!=(y.damping===void 0))throw new Error("Drive targets require matching response coefficients");const _=Lt(y.axis);if(_===void 0)throw new Error("Missing drive axis");b.push({angular:y.type==="angular",axis:_,mode:y.mode==="acceleration"?"acceleration":"force",maximumForce:Lt(y.maxForce),positionTarget:Lt(y.positionTarget),velocityTarget:Lt(y.velocityTarget),stiffness:Lt(y.stiffness),damping:Lt(y.damping)})}s.push({nodeIndex:a,connectedNodeIndex:h,jointIndex:f,joint:{id:n[a].name??`node-${a}`,first:p,second:m,limits:g,drives:b,collideConnected:u.enableCollision===!0}})}catch(u){o.push({code:"unsupported-or-invalid-joint",path:`/nodes/${a}/extensions/${Pa}/joint`,message:u instanceof Error?u.message:String(u)})}}return{declarations:s,issues:o}}const Br=3;class yu{device;modules;_materialBindingNames;_materialModuleNames;constructor(e,n={}){this.device=e,this.modules=n.modules||[];const i=new xl(Object.fromEntries(this.modules.map(r=>[r.name,r])));this._materialBindingNames=t3(i),this._materialModuleNames=n3(i)}createMaterial(e={}){return new i3(this.device,{...e,factory:this})}getBindingNames(){return Array.from(this._materialBindingNames)}ownsBinding(e){if(this._materialBindingNames.has(e))return!0;const n=Iy(e);return n?this._materialModuleNames.has(n):!1}ownsModule(e){return this._materialModuleNames.has(e)}getBindingsByGroup(e){return Object.keys(e).length>0?{[Br]:e}:{}}}function Iy(t){return t.endsWith("Uniforms")?t.slice(0,-8):null}function t3(t){const e=new Set;for(const n of Object.values(t.modules))for(const i of n.bindingLayout||[])i.group===Br&&e.add(i.name);return e}function n3(t){const e=new Set;for(const n of Object.values(t.modules))n.name&&n.bindingLayout?.some(i=>i.group===Br&&i.name===n.name)&&e.add(n.name);return e}class i3 extends dt{id;metadata={};device;factory;shaderInputs;bindings={};_uniformStore;_bindGroupCacheToken={};_dynamicResourceGenerations={};constructor(e,n={}){super(),this.id=n.id||bo("material"),this.device=e,this.factory=n.factory||new yu(e,{modules:n.modules||n.shaderInputs?.getModules()||[]});const i=Object.fromEntries((n.shaderInputs?.getModules()||this.factory.modules).map(r=>[r.name,r]));this.shaderInputs=n.shaderInputs||new xl(i),this._uniformStore=new Ya(this.device,this.shaderInputs.modules,{owner:this});for(const[r,s]of Object.entries(this.shaderInputs.modules))if(this.ownsModule(r)&&vl(s)){const o=this._uniformStore.getManagedUniformBuffer(r);this.bindings[`${r}Uniforms`]=o}this.updateShaderInputs(),n.bindings&&this._replaceOwnedBindings(n.bindings)}clone(e={}){const n=this.factory.createMaterial({id:e.id,shaderInputs:e.shaderInputs,bindings:{...this.getResourceBindings(),...e.bindings}});return e.shaderInputs||n.setProps(this.shaderInputs.getUniformValues()),e.moduleProps&&n.setProps(e.moduleProps),n.metadata={...this.metadata},n.updateShaderInputs(),n}ownsBinding(e){return this.factory.ownsBinding(e)}ownsModule(e){return this.factory.ownsModule(e)}setProps(e){this.shaderInputs.setProps(e)}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this._setOwnedBindings(this.shaderInputs.getBindingValues())&&(this._bindGroupCacheToken={})}getResourceBindings(){const e={};for(const[n,i]of Object.entries(this.bindings))Iy(n)||(e[n]=i);return e}getBindings(e={bindings:[]}){this._syncDynamicResourceGenerations();const n={},i=n;for(const[r,s]of Object.entries(this.bindings))if(Kn(s)){const o=nm(e,r,{fallbackGroup:Br}),a=o?s.resolveTextureBinding(o):null;a&&(i[r]=a)}else s instanceof xt?i[r]=s.buffer:Ci(s)?i[r]=Kp(s):i[r]=s;return this._syncDynamicResourceGenerations(),n}getBindingsByGroup(e={bindings:[]}){return this.factory.getBindingsByGroup(this.getBindings(e))}getBindGroupCacheKey(e){return this._syncDynamicResourceGenerations(),e===Br?this._bindGroupCacheToken:null}getBindingsUpdateTimestamp(){let e=0;for(const n of Object.values(this.bindings))n instanceof Li?e=Math.max(e,n.texture.updateTimestamp):n instanceof H||n instanceof ue||n instanceof yo||n instanceof xt?e=Math.max(e,n.updateTimestamp):Kn(n)?e=n.isReady?Math.max(e,n.updateTimestamp):1/0:Ci(n)&&(e=Math.max(e,(n.buffer instanceof xt,n.buffer.updateTimestamp)));return e}_replaceOwnedBindings(e){this._setOwnedBindings(e)&&(this._bindGroupCacheToken={})}_setOwnedBindings(e){let n=!1;for(const[i,r]of Object.entries(e))r!==void 0&&this.ownsBinding(i)&&this.bindings[i]!==r&&(this.bindings[i]=r,n=!0);return n}_syncDynamicResourceGenerations(){const e={};let n=!1;for(const[i,r]of Object.entries(this.bindings)){const s=r3(r);s!==null&&(e[i]=s,this._dynamicResourceGenerations[i]!==s&&(n=!0))}Object.keys(e).length!==Object.keys(this._dynamicResourceGenerations).length&&(n=!0),this._dynamicResourceGenerations=e,n&&(this._bindGroupCacheToken={})}}function r3(t){return Kn(t)?t.generation:mM(t)?.generation??null}function s3(t){return{scenes:t.scenes,bindings:o3(t)}}function o3(t){const{gltf:e,gltfNodeIndexToNodeMap:n}=t,i=[],r=e.skins||[],s=new Set;for(const o of t.scenes)o.preorderTraversal(a=>{a instanceof Ee&&s.add(a)});for(const[o,a]of e.nodes.entries()){const c=a.skin;if(c===void 0||!a.mesh)continue;const l=Ey(e,c),u=r[l],f=n.get(o);if(!u||!f||!s.has(f))continue;const h=u.joints.flatMap(x=>{const w=n.get(x);return w?[w]:[]});if(h.length!==u.joints.length)continue;const d=a.mesh,p=f.userData.gltfMesh,m=p instanceof Ee?p:f.children.find(x=>x instanceof Ee&&x.id===(d.name||d.id));if(!(m instanceof Ee))continue;const g=[];m.preorderTraversal(x=>{x instanceof nn&&g.push(x)});const b=u.inverseBindMatrices?.value,v=new Float32Array(h.length*16),y=g.some(x=>x.userData.gltfLargeSkinPalette===!0)&&(t.device.type==="webgpu"||h.length>hn);let _;y&&(_=nT(t.device,f.id,v)),i.push({node:f,joints:h,...b instanceof Float32Array?{inverseBindMatrices:b}:{},jointMatrices:v,..._?{skinJointMatrices:_}:{},models:g})}return i}function Ey(t,e){return typeof e=="number"?e:(t.skins||[]).findIndex(n=>{if(n===e||e.id&&n.id===e.id)return!0;if(n.joints.length!==e.joints?.length||!n.joints.every((i,r)=>i===e.joints?.[r]))return!1;if(typeof e.inverseBindMatrices=="number"){const i=t.accessors[e.inverseBindMatrices];return!n.inverseBindMatrices||n.inverseBindMatrices===i}return!0})}const a3=`
struct VertexInputs {
  @location(0) positions: vec3f,
#ifdef HAS_NORMALS
  @location(1) normals: vec3f,
#endif
#ifdef HAS_TANGENTS
  @location(2) TANGENT: vec4f,
#endif
#ifdef HAS_UV
  @location(3) texCoords: vec2f,
#endif
#ifdef HAS_UV_1
  @location(4) texCoords1: vec2f,
#endif
#ifdef HAS_SKIN
  @location(5) JOINTS_0: vec4u,
  @location(6) WEIGHTS_0: vec4f,
#endif
#ifdef HAS_SKIN_1
  @location(7) JOINTS_1: vec4u,
  @location(8) WEIGHTS_1: vec4f,
#endif
#ifdef HAS_GLTF_INSTANCING
  @location(9) instanceModelMatrixCol0: vec4f,
  @location(10) instanceModelMatrixCol1: vec4f,
  @location(11) instanceModelMatrixCol2: vec4f,
  @location(12) instanceModelMatrixCol3: vec4f,
  @builtin(instance_index) instanceIndex: u32,
#else
#ifdef HAS_INSTANCED_MORPH
  @builtin(instance_index) instanceIndex: u32,
#endif
#endif
#ifdef HAS_GPU_CROWD_ANIMATION
  @location(13) instanceAnimationFrames: vec4f,
  @location(14) instanceAnimationBlend: vec4f,
#endif
#ifdef HAS_INSTANCED_MORPH
  @builtin(vertex_index) vertexIndex: u32,
#endif
};

struct FragmentInputs {
  @builtin(position) position: vec4f,
  @location(0) pbrPosition: vec3f,
  @location(1) pbrUV0: vec2f,
  @location(2) pbrUV1: vec2f,
  @location(3) pbrNormal: vec3f,
#ifdef HAS_TANGENTS
  @location(4) pbrTangent: vec4f,
#endif
};

@vertex
fn vertexMain(inputs: VertexInputs) -> FragmentInputs {
  var outputs: FragmentInputs;
  var position = vec4f(inputs.positions, 1.0);
  var normal = vec3f(0.0, 0.0, 1.0);
  var tangent = vec4f(1.0, 0.0, 0.0, 1.0);
  var uv0 = vec2f(0.0, 0.0);
  var uv1 = vec2f(0.0, 0.0);

#ifdef HAS_NORMALS
  normal = inputs.normals;
#endif
#ifdef HAS_UV
  uv0 = inputs.texCoords;
#endif
#ifdef HAS_UV_1
  uv1 = inputs.texCoords1;
#endif
#ifdef HAS_TANGENTS
  tangent = inputs.TANGENT;
#endif

#ifdef HAS_INSTANCED_MORPH
  var animationFrames = vec4f(0.0);
  var animationBlend = vec4f(0.0);
#ifdef HAS_GPU_CROWD_ANIMATION
  animationFrames = inputs.instanceAnimationFrames;
  animationBlend = inputs.instanceAnimationBlend;
#endif
  position = vec4f(
    position.xyz + getGPUCrowdMorphDelta(
      inputs.instanceIndex,
      inputs.vertexIndex,
      0u,
      u32(CROWD_MORPH_VERTEX_COUNT),
      u32(CROWD_MORPH_TARGET_COUNT),
      u32(CROWD_ANIMATION_JOINT_COUNT),
      animationFrames,
      animationBlend,
      u32(CROWD_ANIMATION_FRAME_STRIDE)
    ),
    1.0
  );
#ifdef HAS_NORMALS
  normal = normalize(normal + getGPUCrowdMorphDelta(
    inputs.instanceIndex,
    inputs.vertexIndex,
    1u,
    u32(CROWD_MORPH_VERTEX_COUNT),
    u32(CROWD_MORPH_TARGET_COUNT),
    u32(CROWD_ANIMATION_JOINT_COUNT),
    animationFrames,
    animationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  ));
#endif
#ifdef HAS_TANGENTS
  tangent = vec4f(normalize(tangent.xyz + getGPUCrowdMorphDelta(
    inputs.instanceIndex,
    inputs.vertexIndex,
    2u,
    u32(CROWD_MORPH_VERTEX_COUNT),
    u32(CROWD_MORPH_TARGET_COUNT),
    u32(CROWD_ANIMATION_JOINT_COUNT),
    animationFrames,
    animationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  )), tangent.w);
#endif
#endif

#ifdef HAS_SKIN
#ifdef HAS_GPU_CROWD_ANIMATION
  var skinMatrix = getGPUAnimatedSkinMatrix(
    inputs.WEIGHTS_0,
    inputs.JOINTS_0,
    inputs.instanceAnimationFrames,
    inputs.instanceAnimationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  );
#else
#ifdef HAS_INSTANCED_SKIN
  var skinMatrix = getInstancedSkinMatrix(
    inputs.WEIGHTS_0,
    inputs.JOINTS_0,
    inputs.instanceIndex,
    u32(CROWD_JOINTS_PER_INSTANCE)
  );
#else
  var skinMatrix = getSkinMatrix(inputs.WEIGHTS_0, inputs.JOINTS_0);
#endif
#endif
#ifdef HAS_SKIN_1
#ifdef HAS_GPU_CROWD_ANIMATION
  skinMatrix += getGPUAnimatedSkinMatrix(
    inputs.WEIGHTS_1,
    inputs.JOINTS_1,
    inputs.instanceAnimationFrames,
    inputs.instanceAnimationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  );
#else
#ifdef HAS_INSTANCED_SKIN
  skinMatrix += getInstancedSkinMatrix(
    inputs.WEIGHTS_1,
    inputs.JOINTS_1,
    inputs.instanceIndex,
    u32(CROWD_JOINTS_PER_INSTANCE)
  );
#else
  skinMatrix += getSkinMatrix(inputs.WEIGHTS_1, inputs.JOINTS_1);
#endif
#endif
#endif
  position = skinMatrix * position;
  normal = normalize((skinMatrix * vec4f(normal, 0.0)).xyz);
#ifdef HAS_TANGENTS
  tangent = vec4f(normalize((skinMatrix * vec4f(tangent.xyz, 0.0)).xyz), tangent.w);
#endif
#endif

#ifdef HAS_GLTF_INSTANCING
  var instanceMatrix = mat4x4f(
    inputs.instanceModelMatrixCol0,
    inputs.instanceModelMatrixCol1,
    inputs.instanceModelMatrixCol2,
    inputs.instanceModelMatrixCol3
  );
#ifdef HAS_GPU_CROWD_ANIMATION
  instanceMatrix *= sampleGPUAnimationMatrix(
    inputs.instanceAnimationFrames,
    inputs.instanceAnimationBlend,
    0u,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  );
#endif
  position = instanceMatrix * position;
  normal = normalize(normalTransform_direction(mat3x3f(
    instanceMatrix[0].xyz,
    instanceMatrix[1].xyz,
    instanceMatrix[2].xyz
  ), normal));
#ifdef HAS_TANGENTS
  tangent = vec4f(normalize((instanceMatrix * vec4f(tangent.xyz, 0.0)).xyz), tangent.w);
#endif
#endif

  var resolvedModelMatrix = pbrProjection.modelMatrix;
  var resolvedNormalMatrix = pbrProjection.normalMatrix;
#ifdef HAS_PUBLISHED_TRANSFORMS
  if(publishedTransforms.bodyIndex>=0){
    let bodyMatrix=publishedBodyMatrices[u32(publishedTransforms.bodyIndex)];
    resolvedModelMatrix=bodyMatrix*resolvedModelMatrix;
    resolvedNormalMatrix=bodyMatrix*resolvedNormalMatrix;
  }
#endif
  let worldPosition = resolvedModelMatrix * position;

#ifdef HAS_NORMALS
  normal = normalize((resolvedNormalMatrix * vec4f(normal, 0.0)).xyz);
#endif
#ifdef HAS_TANGENTS
  let worldTangent = normalize((resolvedModelMatrix * vec4f(tangent.xyz, 0.0)).xyz);
  outputs.pbrTangent = vec4f(worldTangent, tangent.w);
#endif

  outputs.position = pbrProjection.modelViewProjectionMatrix * position;
#ifdef HAS_PUBLISHED_TRANSFORMS
  if(publishedTransforms.bodyIndex>=0){outputs.position=publishedTransforms.viewProjection*worldPosition;}
#endif
  outputs.pbrPosition = worldPosition.xyz / worldPosition.w;
  outputs.pbrUV0 = uv0;
  outputs.pbrUV1 = uv1;
  outputs.pbrNormal = normal;
  return outputs;
}

@fragment
fn fragmentMain(inputs: FragmentInputs, @builtin(front_facing) frontFacing: bool) -> @location(0) vec4f {
  pbr_setFrontFacing(frontFacing);
  var tangentFrame = mat3x3f();
#ifdef HAS_TANGENTS
  let tangent = normalize(inputs.pbrTangent.xyz);
  let bitangent = normalize(cross(inputs.pbrNormal, tangent)) * inputs.pbrTangent.w;
  tangentFrame = mat3x3f(tangent, bitangent, inputs.pbrNormal);
#endif
  pbr_setSurfaceInputs(inputs.pbrPosition, inputs.pbrNormal, tangentFrame, inputs.pbrUV0, inputs.pbrUV1);
  return pbr_filterColorWithCamera(vec4f(1.0), pbrProjection.camera);
}
`,c3=`#version 300 es

  // in vec4 POSITION;
  in vec4 positions;

  #ifdef HAS_NORMALS
    // in vec4 NORMAL;
    in vec4 normals;
  #endif

  #ifdef HAS_TANGENTS
    in vec4 TANGENT;
  #endif

  #ifdef HAS_UV
    // in vec2 TEXCOORD_0;
    in vec2 texCoords;
  #endif

  #ifdef HAS_UV_1
    in vec2 texCoords1;
  #endif

  #ifdef HAS_SKIN
    in uvec4 JOINTS_0;
    in vec4 WEIGHTS_0;
  #endif

  #ifdef HAS_SKIN_1
    in uvec4 JOINTS_1;
    in vec4 WEIGHTS_1;
  #endif

  #ifdef HAS_GLTF_INSTANCING
    in vec4 instanceModelMatrixCol0;
    in vec4 instanceModelMatrixCol1;
    in vec4 instanceModelMatrixCol2;
    in vec4 instanceModelMatrixCol3;
  #endif

  #ifdef HAS_GPU_CROWD_ANIMATION
    in vec4 instanceAnimationFrames;
    in vec4 instanceAnimationBlend;
  #endif

  void main(void) {
    vec4 _NORMAL = vec4(0.);
    vec4 _TANGENT = vec4(0.);
    vec2 _TEXCOORD_0 = vec2(0.);
    vec2 _TEXCOORD_1 = vec2(0.);

    #ifdef HAS_NORMALS
      _NORMAL = normals;
    #endif

    #ifdef HAS_TANGENTS
      _TANGENT = TANGENT;
    #endif

    #ifdef HAS_UV
      _TEXCOORD_0 = texCoords;
    #endif

    #ifdef HAS_UV_1
      _TEXCOORD_1 = texCoords1;
    #endif

    vec4 pos = positions;

    #ifdef HAS_INSTANCED_MORPH
      vec4 animationFrames = vec4(0.0);
      vec4 animationBlend = vec4(0.0);
      #ifdef HAS_GPU_CROWD_ANIMATION
        animationFrames = instanceAnimationFrames;
        animationBlend = instanceAnimationBlend;
      #endif
      pos.xyz += getGPUCrowdMorphDelta(
        uint(gl_InstanceID),
        uint(gl_VertexID),
        0u,
        uint(CROWD_MORPH_TARGET_COUNT),
        uint(CROWD_ANIMATION_JOINT_COUNT),
        animationFrames,
        animationBlend
      );
      #ifdef HAS_NORMALS
        _NORMAL.xyz = normalize(_NORMAL.xyz + getGPUCrowdMorphDelta(
          uint(gl_InstanceID),
          uint(gl_VertexID),
          1u,
          uint(CROWD_MORPH_TARGET_COUNT),
          uint(CROWD_ANIMATION_JOINT_COUNT),
          animationFrames,
          animationBlend
        ));
      #endif
      #ifdef HAS_TANGENTS
        _TANGENT.xyz = normalize(_TANGENT.xyz + getGPUCrowdMorphDelta(
          uint(gl_InstanceID),
          uint(gl_VertexID),
          2u,
          uint(CROWD_MORPH_TARGET_COUNT),
          uint(CROWD_ANIMATION_JOINT_COUNT),
          animationFrames,
          animationBlend
        ));
      #endif
    #endif

    #ifdef HAS_SKIN
      #ifdef HAS_GPU_CROWD_ANIMATION
        mat4 skinMat = getGPUAnimatedSkinMatrix(
          WEIGHTS_0,
          JOINTS_0,
          instanceAnimationFrames,
          instanceAnimationBlend
        );
      #else
      #ifdef HAS_INSTANCED_SKIN
        mat4 skinMat = getInstancedSkinMatrix(
          WEIGHTS_0,
          JOINTS_0,
          uint(gl_InstanceID),
          uint(CROWD_JOINTS_PER_INSTANCE)
        );
      #else
      mat4 skinMat = getSkinMatrix(WEIGHTS_0, JOINTS_0);
      #endif
      #endif
      #ifdef HAS_SKIN_1
        #ifdef HAS_GPU_CROWD_ANIMATION
          skinMat += getGPUAnimatedSkinMatrix(
            WEIGHTS_1,
            JOINTS_1,
            instanceAnimationFrames,
            instanceAnimationBlend
          );
        #else
        #ifdef HAS_INSTANCED_SKIN
          skinMat += getInstancedSkinMatrix(
            WEIGHTS_1,
            JOINTS_1,
            uint(gl_InstanceID),
            uint(CROWD_JOINTS_PER_INSTANCE)
          );
        #else
          skinMat += getSkinMatrix(WEIGHTS_1, JOINTS_1);
        #endif
        #endif
      #endif
      pos = skinMat * pos;
      _NORMAL = skinMat * _NORMAL;
      _TANGENT = vec4((skinMat * vec4(_TANGENT.xyz, 0.)).xyz, _TANGENT.w);
    #endif

    #ifdef HAS_GLTF_INSTANCING
      mat4 instanceMatrix = mat4(
        instanceModelMatrixCol0,
        instanceModelMatrixCol1,
        instanceModelMatrixCol2,
        instanceModelMatrixCol3
      );
      #ifdef HAS_GPU_CROWD_ANIMATION
        instanceMatrix *= sampleGPUAnimationMatrix(
          instanceAnimationFrames,
          instanceAnimationBlend,
          0
        );
      #endif
      pos = instanceMatrix * pos;
      _NORMAL = vec4(normalize(transpose(inverse(mat3(instanceMatrix))) * _NORMAL.xyz), 0.0);
      _TANGENT = vec4(normalize(mat3(instanceMatrix) * _TANGENT.xyz), _TANGENT.w);
    #endif

    pbr_setPositionNormalTangentUV(pos, _NORMAL, _TANGENT, _TEXCOORD_0, _TEXCOORD_1);
    gl_Position = pbrProjection.modelViewProjectionMatrix * pos;
  }
`,l3=`#version 300 es
  out vec4 fragmentColor;

  void main(void) {
    vec3 pos = pbr_vPosition;
    fragmentColor = pbr_filterColor(vec4(1.0));
  }
`;function bu(t,e){const n=e.materialFactory||new yu(t,{modules:[bl]}),i={...e.parsedPPBRMaterial.uniforms};delete i.camera,delete i.environmentIntensity,delete i.environmentRotation,delete i.environmentMipCount;const r=Object.fromEntries(Object.entries({...i,...e.parsedPPBRMaterial.bindings}).filter(([o,a])=>n.ownsBinding(o)&&d3(a))),s=n.createMaterial({id:e.id,bindings:r});return e.resourceOwner&&s.transferOwnershipTo(e.resourceOwner),s.setProps({pbrMaterial:i}),s}class u3 extends dt{}function f3(t,e){const n=new u3;try{return h3(t,e,n)}catch(i){throw n.destroy(),i}}function h3(t,e,n){const{id:i,geometry:r,parsedPPBRMaterial:s,vertexCount:o,modelOptions:a={},instanceMatrices:c,usesLargeSkinPalette:l=!1,morphTargets:u=[]}=e;if(e.publishedTransforms&&t.type!=="webgpu")throw new Error("Published transforms require WebGPU");const f=a.userData?.gltfAnimatedCrowd;if(f&&c)throw new Error("Nested glTF crowd instancing is unsupported");D.info(4,"createGLTFModel defines: ",s.defines)();const h={depthWriteEnabled:!0,depthCompare:"less",depthFormat:"depth24plus",cullMode:"back"},d={},p=[],m=[],g=[],b=e.scenegraphGPUAnimation,v=b?.layout||f?.gpuAnimation,y=!!v,_=!!(c||f||b);if(_)for(let z=0;z<4;z++){const W=new Float32Array((f?.capacity||c?.length||1)*4);c?.forEach((ae,le)=>{for(let pe=0;pe<4;pe++)W[le*4+pe]=ae[z*4+pe]}),b&&(W[z]=1);const J=`instanceModelMatrixCol${z}`,U=t.createBuffer({id:`${i||"gltf"}-${J}`,data:W,usage:H.VERTEX|H.COPY_DST});d[J]=U,p.push({name:J,format:"float32x4",stepMode:"instance"}),n.adopt(U),m.push(U),g.push(W)}const x=!!s.defines.HAS_SKIN,w=!!(l&&x&&!f&&!y),T=!!(f&&x&&!y);let C,L;f&&T&&(L=new Float32Array(f.capacity*f.jointsPerInstance*16),C=t.type==="webgpu"?t.createBuffer({id:`${i||"gltf"}-crowd-joint-matrices`,byteLength:L.byteLength,usage:H.STORAGE|H.COPY_DST}):t.createTexture({id:`${i||"gltf"}-crowd-joint-matrices`,format:"rgba32float",width:f.jointsPerInstance*4,height:f.capacity,usage:ue.SAMPLE|ue.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}}),n.adopt(C));const P=u.length,N=Math.floor((r.attributes.POSITION?.value.length||0)/3);let O,B,G;if(P>0&&N>0){const z=new Float32Array(P*3*N*4);for(const[W,J]of u.entries())for(const[U,ae]of["POSITION","NORMAL","TANGENT"].entries()){const le=J[ae];if(!le)continue;const pe=ae==="TANGENT"&&le.length===N*4?4:3;for(let we=0;we<N;we++){const Te=((W*3+U)*N+we)*4,Re=we*pe;z[Te]=le[Re]||0,z[Te+1]=le[Re+1]||0,z[Te+2]=le[Re+2]||0}}if(O=ec(t,`${i||"gltf"}-crowd-morph-targets`,z,N,P*3),n.adopt(O),!y){const W=Math.ceil(P/4),J=f?.capacity||1;B=new Float32Array(J*W*4),G=ec(t,`${i||"gltf"}-crowd-morph-weights`,B,W,J),n.adopt(G)}}const A=x&&(b?.jointCount||f?.jointsPerInstance)||0,E=Qc(A,P),R=v?new lx(t,v,A,P,f?.capacity||1,i):void 0,F=R?.animationFrames;R&&(Object.assign(d,R.attributes),p.push(...R.bufferLayout),n.adopt(R));let M=a3;for(const[z,W]of[["CROWD_JOINTS_PER_INSTANCE",f?.jointsPerInstance||0],["CROWD_MORPH_VERTEX_COUNT",N],["CROWD_MORPH_TARGET_COUNT",P],["CROWD_ANIMATION_JOINT_COUNT",A],["CROWD_ANIMATION_FRAME_STRIDE",E]])M=M.replaceAll(`u32(${z})`,`u32(${W})`);const I={id:i,source:M,vs:c3,fs:l3,geometry:e.gpuGeometry??r,...e.gpuGeometry?{sourceGeometry:r}:{},topology:r.topology,vertexCount:o,modules:[bl,Tw,...R||O?[Ew]:[],...e.publishedTransforms?[fT]:[]],...a,..._?{attributes:{...a.attributes,...d},bufferLayout:[...a.bufferLayout||[],...p],instanceCount:b?1:c?.length||0,isInstanced:!0}:{},defines:{...s.defines,...e.publishedTransforms?{HAS_PUBLISHED_TRANSFORMS:!0}:{},...a.defines,..._?{HAS_GLTF_INSTANCING:!0}:{},...T?{HAS_INSTANCED_SKIN:!0,CROWD_JOINTS_PER_INSTANCE:f.jointsPerInstance}:{},...w?{HAS_LARGE_SKIN:!0}:{},...R?.defines,...O?{HAS_INSTANCED_MORPH:!0,CROWD_MORPH_TARGET_COUNT:P}:{},...R||O?{CROWD_ANIMATION_JOINT_COUNT:A}:{}},parameters:{...h,...s.parameters,...a.parameters}};_&&t.type==="webgpu"&&I.source===M&&!I.modules?.some(z=>z.name===Ff.name)&&(I.modules=[...I.modules??[],Ff]);const k=e.material||bu(t,{id:i?`${i}-material`:void 0,parsedPPBRMaterial:s,resourceOwner:e.resourceOwner});I.material=k;const j=n.adopt(new gu(t,I)),ge={...s.uniforms,...a.uniforms,...s.bindings,...a.bindings},Z=p3(j.shaderInputs.getModules(),k,ge);j.shaderInputs.setProps(Z),e.publishedTransforms&&j.shaderInputs.setProps({publishedTransforms:{publishedBodyMatrices:e.publishedTransforms,bodyIndex:-1}}),C&&j.shaderInputs.setProps({skin:{jointMatrices:[],skinJointMatrices:C}}),(F||O||G)&&j.shaderInputs.setProps({gpuAnimation:{...R?.bindings,...O?{gpuMorphTargets:O}:{},...G?{gpuMorphWeights:G}:{}}});const oe=new nn({owner:e.nodeOwner,gpuAnimation:R,model:j,bounds:e.bounds,instanceMatrices:c});return oe.userData.gltfLargeSkinPalette=w,B&&G&&!f&&(oe.userData.morphWeightTransport={values:B,data:G,packedTargetCount:Math.ceil(P/4)}),f&&(oe.userData.gltfAnimatedCrowd={transformBuffers:m,transformColumns:g,skinJointMatrices:C,jointMatrices:L,jointsPerInstance:f.jointsPerInstance,morphTargetCount:P,morphTargetData:O,morphWeights:B,morphWeightData:G,animationFrames:F,animationFrameValues:R?.animationFrameValues,animationFrameStride:E,animationJointCount:A,animationParameters:R?.animationParameters,animationParameterBuffer:R?.animationParameterBuffer,animationBlend:R?.animationBlend,animationBlendBuffer:R?.animationBlendBuffer}),oe.takeOwnershipOf(j),oe.takeOwnershipOf(n),oe}function d3(t){return t instanceof H||t instanceof _l||t instanceof Mi||t instanceof ue||t instanceof Li}function p3(t,e,n){const i=new Map;for(const s of t){for(const o of Object.keys(s.uniformTypes||{}))i.set(o,s.name);for(const o of s.bindingLayout||[])i.set(o.name,s.name)}const r={};for(const[s,o]of Object.entries(n)){if(o===void 0)continue;const a=i.get(s);!a||e.ownsModule(a)||(r[a]||={},r[a][s]=o)}return r}function m3(t,e){const n=e.extensions?.EXT_mesh_gpu_instancing?.attributes;if(!n||typeof n!="object")return null;const i={};let r;for(const[o,a]of Object.entries(n)){const c=typeof a=="number"?t.accessors[a]:a;if(!c||!ArrayBuffer.isView(c.value))throw new Error(`Invalid glTF instance accessor for ${o}`);if(r!==void 0&&c.count!==r)throw new Error("glTF instance attributes must have matching accessor counts");r=c.count,i[o]={value:c.value,size:c.components||g3(c.type),count:c.count,normalized:!!c.normalized}}const s=[];for(let o=0;o<(r||0);o++){const a=Na(i.TRANSLATION,o,[0,0,0]),c=Na(i.ROTATION,o,[0,0,0,1]),l=Na(i.SCALE,o,[1,1,1]),u=Math.hypot(...c);if(u>0)for(let f=0;f<c.length;f++)c[f]/=u;s.push(new Q().translate(a).multiplyRight(new Q().fromQuaternion(c)).scale(l))}return{matrices:s,attributes:i}}function Na(t,e,n){if(!t)return[...n];const i=t.value;return n.map((r,s)=>{const o=i[e*t.size+s];return o===void 0?r:t.normalized?t.value instanceof Int8Array?Math.max(o/127,-1):t.value instanceof Int16Array?Math.max(o/32767,-1):t.value instanceof Uint8Array?o/255:t.value instanceof Uint16Array?o/65535:o:o})}function g3(t){switch(t){case"VEC2":return 2;case"VEC3":return 3;case"VEC4":return 4;default:return 1}}function hd(t,e){const{matrices:n,attributes:i}=t,r=n.length>0&&n[0].determinant()<0;if(n.every(c=>c.determinant()<0===r))return[t];const s=[],o=[[],[]];let a=-1;for(const[c,l]of n.entries()){const u=+(l.determinant()<0);e?(u!==a&&s.push([]),s[s.length-1].push(c)):(o[u].length||s.push(o[u]),o[u].push(c)),a=u}return s.map(c=>({matrices:c.map(l=>n[l]),sourceIndices:c,attributes:Object.fromEntries(Object.entries(i).map(([l,u])=>{const f=u.value,h=f.slice(0,c.length*u.size);for(const[d,p]of c.entries())h.set(f.subarray(p*u.size,(p+1)*u.size),d*u.size);return[l,{...u,count:c.length,value:h}]}))}))}const vu=[ke("baseColor","pbr_baseColorSampler","baseColorTexture",["pbrMetallicRoughness","baseColorTexture"]),ke("metallicRoughness","pbr_metallicRoughnessSampler","metallicRoughnessTexture",["pbrMetallicRoughness","metallicRoughnessTexture"]),ke("normal","pbr_normalSampler","normalTexture",["normalTexture"]),ke("occlusion","pbr_occlusionSampler","occlusionTexture",["occlusionTexture"]),ke("emissive","pbr_emissiveSampler","emissiveTexture",["emissiveTexture"]),ke("specularColor","pbr_specularColorSampler","KHR_materials_specular.specularColorTexture",["extensions","KHR_materials_specular","specularColorTexture"]),ke("specularIntensity","pbr_specularIntensitySampler","KHR_materials_specular.specularTexture",["extensions","KHR_materials_specular","specularTexture"]),ke("transmission","pbr_transmissionSampler","KHR_materials_transmission.transmissionTexture",["extensions","KHR_materials_transmission","transmissionTexture"]),ke("thickness","pbr_thicknessSampler","KHR_materials_volume.thicknessTexture",["extensions","KHR_materials_volume","thicknessTexture"]),ke("clearcoat","pbr_clearcoatSampler","KHR_materials_clearcoat.clearcoatTexture",["extensions","KHR_materials_clearcoat","clearcoatTexture"]),ke("clearcoatRoughness","pbr_clearcoatRoughnessSampler","KHR_materials_clearcoat.clearcoatRoughnessTexture",["extensions","KHR_materials_clearcoat","clearcoatRoughnessTexture"]),ke("clearcoatNormal","pbr_clearcoatNormalSampler","KHR_materials_clearcoat.clearcoatNormalTexture",["extensions","KHR_materials_clearcoat","clearcoatNormalTexture"]),ke("sheenColor","pbr_sheenColorSampler","KHR_materials_sheen.sheenColorTexture",["extensions","KHR_materials_sheen","sheenColorTexture"]),ke("sheenRoughness","pbr_sheenRoughnessSampler","KHR_materials_sheen.sheenRoughnessTexture",["extensions","KHR_materials_sheen","sheenRoughnessTexture"]),ke("iridescence","pbr_iridescenceSampler","KHR_materials_iridescence.iridescenceTexture",["extensions","KHR_materials_iridescence","iridescenceTexture"]),ke("iridescenceThickness","pbr_iridescenceThicknessSampler","KHR_materials_iridescence.iridescenceThicknessTexture",["extensions","KHR_materials_iridescence","iridescenceThicknessTexture"]),ke("anisotropy","pbr_anisotropySampler","KHR_materials_anisotropy.anisotropyTexture",["extensions","KHR_materials_anisotropy","anisotropyTexture"]),ke("bump","pbr_bumpSampler","EXT_materials_bump.bumpTexture",["extensions","EXT_materials_bump","bumpTexture"]),ke("diffuseTransmission","pbr_diffuseTransmissionSampler","KHR_materials_diffuse_transmission.diffuseTransmissionTexture",["extensions","KHR_materials_diffuse_transmission","diffuseTransmissionTexture"]),ke("diffuseTransmissionColor","pbr_diffuseTransmissionColorSampler","KHR_materials_diffuse_transmission.diffuseTransmissionColorTexture",["extensions","KHR_materials_diffuse_transmission","diffuseTransmissionColorTexture"]),ke("multiscatterColor","pbr_multiscatterColorSampler","KHR_materials_volume_scatter.multiscatterColorTexture",["extensions","KHR_materials_volume_scatter","multiscatterColorTexture"])],y3=new Map(vu.map(t=>[t.slot,t]));function ke(t,e,n,i){return{slot:t,binding:e,displayName:n,pathSegments:i,colorSpace:t==="baseColor"||t==="emissive"||t==="specularColor"||t==="sheenColor"||t==="diffuseTransmissionColor"||t==="multiscatterColor"?"srgb":"linear",uvSetUniform:`${t}UVSet`,uvTransformUniform:`${t}UVTransform`}}function b3(){return vu}function _u(t){const e=y3.get(t);if(!e)throw new Error(`Unknown PBR texture transform slot ${t}`);return e}function Ro(t){const e=t?.extensions?.KHR_texture_transform;return{offset:e?.offset?[e.offset[0],e.offset[1]]:[0,0],rotation:e?.rotation??0,scale:e?.scale?[e.scale[0],e.scale[1]]:[1,1]}}function ki(t){return t?.extensions?.KHR_texture_transform?.texCoord??t?.texCoord??0}function v3(t){if(t[0]==="extensions"&&t[1]==="KHR_materials_scatter"){const e=t[2]==="scatterStrengthTexture"?"diffuseTransmission":t[2]==="multiscatterColorTexture"?"multiscatterColor":null;if(e&&t.length===3)return{..._u(e),pathSegments:t}}return vu.find(e=>e.pathSegments.length===t.length&&e.pathSegments.every((n,i)=>t[i]===n))||null}function _3(t,e){$(t.lightmaps.length>0);const n=new Set;for(const i of t.lightmaps)$(Number.isInteger(i.primitive)&&i.primitive>=0&&i.primitive<e),$(!n.has(i.primitive)),n.add(i.primitive)}function dd(t,e={}){const n=t.intensity??1,i=e.intensity??1;$(Number.isFinite(n)&&n>=0),$(Number.isFinite(i)&&i>=0);const r=new Hn(Mr({offset:e.offset??[0,0],rotation:e.rotation??0,scale:e.scale??[1,1]})),s=Mr(Ro(t.lightmapTexture));return{textureIndex:t.lightmapTexture.index,texCoord:ki(t.lightmapTexture),transform:r.multiplyRight(s),intensity:n*i}}function x3(t){const e=["_LIGHTMAP_OFFSET","_LIGHTMAP_SCALE","_LIGHTMAP_ROTATION","_LIGHTMAP_INTENSITY"];if(!e.some(i=>t.attributes[i]))return null;const n=[2,2,1,1];for(const[i,r]of e.entries()){const s=t.attributes[r];s&&($(s.value instanceof Float32Array&&!s.normalized),$(s.size===n[i]),$(s.count===t.matrices.length),$(s.value.length===s.count*s.size),$(s.value.every(o=>Number.isFinite(o)&&(r!=="_LIGHTMAP_INTENSITY"||o>=0))))}return t.matrices.map((i,r)=>{const s=t.attributes._LIGHTMAP_OFFSET?.value,o=t.attributes._LIGHTMAP_SCALE?.value,a=t.attributes._LIGHTMAP_ROTATION?.value,c=t.attributes._LIGHTMAP_INTENSITY?.value;return{offset:s?[s[r*2],s[r*2+1]]:[0,0],scale:o?[o[r*2],o[r*2+1]]:[1,1],rotation:a?.[r]??0,intensity:c?.[r]??1}})}var ve;(function(t){t[t.POINTS=0]="POINTS",t[t.LINES=1]="LINES",t[t.LINE_LOOP=2]="LINE_LOOP",t[t.LINE_STRIP=3]="LINE_STRIP",t[t.TRIANGLES=4]="TRIANGLES",t[t.TRIANGLE_STRIP=5]="TRIANGLE_STRIP",t[t.TRIANGLE_FAN=6]="TRIANGLE_FAN",t[t.ONE=1]="ONE",t[t.SRC_ALPHA=770]="SRC_ALPHA",t[t.ONE_MINUS_SRC_ALPHA=771]="ONE_MINUS_SRC_ALPHA",t[t.FUNC_ADD=32774]="FUNC_ADD",t[t.LINEAR=9729]="LINEAR",t[t.NEAREST=9728]="NEAREST",t[t.NEAREST_MIPMAP_NEAREST=9984]="NEAREST_MIPMAP_NEAREST",t[t.LINEAR_MIPMAP_NEAREST=9985]="LINEAR_MIPMAP_NEAREST",t[t.NEAREST_MIPMAP_LINEAR=9986]="NEAREST_MIPMAP_LINEAR",t[t.LINEAR_MIPMAP_LINEAR=9987]="LINEAR_MIPMAP_LINEAR",t[t.TEXTURE_MAG_FILTER=10240]="TEXTURE_MAG_FILTER",t[t.TEXTURE_MIN_FILTER=10241]="TEXTURE_MIN_FILTER",t[t.TEXTURE_WRAP_S=10242]="TEXTURE_WRAP_S",t[t.TEXTURE_WRAP_T=10243]="TEXTURE_WRAP_T",t[t.REPEAT=10497]="REPEAT",t[t.CLAMP_TO_EDGE=33071]="CLAMP_TO_EDGE",t[t.MIRRORED_REPEAT=33648]="MIRRORED_REPEAT",t[t.UNPACK_FLIP_Y_WEBGL=37440]="UNPACK_FLIP_Y_WEBGL"})(ve||(ve={}));function S3(t){switch(t){case ve.POINTS:return"point-list";case ve.LINES:return"line-list";case ve.LINE_STRIP:return"line-strip";case ve.TRIANGLES:return"triangle-list";case ve.TRIANGLE_STRIP:return"triangle-strip";default:throw new Error(String(t))}}function w3(t,e,n){if(t!==ve.LINE_LOOP&&t!==ve.TRIANGLE_FAN)return{topology:S3(t)};const i=e?.length??n,r=t===ve.LINE_LOOP?i>=2?i*2:0:i>=3?(i-2)*3:0,s=e instanceof Uint32Array||!e&&n>65536?Uint32Array:Uint16Array,o=new s(r),a=c=>e?.[c]??c;if(t===ve.LINE_LOOP){for(let c=0;c<i;c++)o[c*2]=a(c),o[c*2+1]=a((c+1)%i);return{topology:"line-list",indices:o}}for(let c=0;c<i-2;c++)o[c*3]=a(0),o[c*3+1]=a(c+1),o[c*3+2]=a(c+2);return{topology:"triangle-list",indices:o}}function M3(t){const{diffuseTexture:e,specularTexture:n,brdfLUTTexture:i}=t;return $(!e.destroyed&&!n.destroyed&&!i.destroyed&&e.device===n.device&&e.device===i.device&&e.dimension==="cube"&&n.dimension==="cube"&&i.dimension==="2d"),{pbr_diffuseEnvSampler:e,pbr_specularEnvSampler:n,pbr_brdfLUT:i}}function T3(t){return{environmentIntensity:t.intensity??1,environmentRotation:t.rotation??0,environmentMipCount:t.specularTexture.mipLevels}}function A3(t={}){const e=t.wrapS??t.parameters?.[ve.TEXTURE_WRAP_S],n=t.wrapT??t.parameters?.[ve.TEXTURE_WRAP_T],i=t.magFilter??t.parameters?.[ve.TEXTURE_MAG_FILTER],r=t.minFilter??t.parameters?.[ve.TEXTURE_MIN_FILTER],s=pd(e),o=pd(n),a=C3(i);return{...s?{addressModeU:s}:{},...o?{addressModeV:o}:{},...a?{magFilter:a}:{},...I3(r)}}function pd(t){switch(t){case ve.CLAMP_TO_EDGE:return"clamp-to-edge";case ve.REPEAT:return"repeat";case ve.MIRRORED_REPEAT:return"mirror-repeat";default:return}}function C3(t){switch(t){case ve.NEAREST:return"nearest";case ve.LINEAR:return"linear";default:return}}function I3(t){switch(t){case ve.NEAREST:return{minFilter:"nearest"};case ve.LINEAR:return{minFilter:"linear"};case ve.NEAREST_MIPMAP_NEAREST:return{minFilter:"nearest",mipmapFilter:"nearest"};case ve.LINEAR_MIPMAP_NEAREST:return{minFilter:"linear",mipmapFilter:"nearest"};case ve.NEAREST_MIPMAP_LINEAR:return{minFilter:"nearest",mipmapFilter:"linear"};case ve.LINEAR_MIPMAP_LINEAR:return{minFilter:"linear",mipmapFilter:"linear"};default:return{}}}const E3={NORMAL:["NORMAL","normals"],TANGENT:["TANGENT"],TEXCOORD_0:["TEXCOORD_0","texCoords"],TEXCOORD_1:["TEXCOORD_1","texCoords1"],JOINTS_0:["JOINTS_0"],WEIGHTS_0:["WEIGHTS_0"],JOINTS_1:["JOINTS_1"],WEIGHTS_1:["WEIGHTS_1"],COLOR_0:["COLOR_0","colors"]};function L3(t){return"specularTexture"in t}function R3(t,e,n,i){const r={defines:{MANUAL_SRGB:!0},bindings:{},uniforms:{camera:[0,0,0],metallicRoughnessValues:[1,1]},parameters:{},glParameters:{},textureCache:i.textureCache,textureOwner:i.textureOwner,generatedTextures:[]};r.defines.USE_TEX_LOD=!0;const{imageBasedLightingEnvironment:s}=i;if(s&&(L3(s)?(Object.assign(r.bindings,M3(s)),Object.assign(r.uniforms,T3(s)),r.defines.USE_SCENE_ENVIRONMENT=!0):(r.bindings.pbr_diffuseEnvSampler=s.diffuseEnvSampler.texture,r.bindings.pbr_specularEnvSampler=s.specularEnvSampler.texture,r.bindings.pbr_brdfLUT=s.brdfLutTexture.texture),r.uniforms.IBLenabled=!0,r.uniforms.scaleIBLAmbient=[1,1]),i?.pbrDebug&&(r.defines.PBR_DEBUG=!0,r.uniforms.scaleDiffBaseMR=[0,0,0,0],r.uniforms.scaleFGDSpec=[0,0,0,0]),_t(n,"NORMAL")&&(r.defines.HAS_NORMALS=!0),_t(n,"TANGENT")&&i?.useTangents&&(r.defines.HAS_TANGENTS=!0),_t(n,"TEXCOORD_0")&&(r.defines.HAS_UV=!0),_t(n,"TEXCOORD_1")&&(r.defines.HAS_UV_1=!0),_t(n,"JOINTS_0")&&_t(n,"WEIGHTS_0")&&(r.defines.HAS_SKIN=!0),r.defines.HAS_SKIN&&_t(n,"JOINTS_1")&&_t(n,"WEIGHTS_1")&&(r.defines.HAS_SKIN_1=!0),_t(n,"COLOR_0")&&(r.defines.HAS_COLORS=!0),i?.imageBasedLightingEnvironment&&(r.defines.USE_IBL=!0),i?.lights&&(r.defines.USE_LIGHTS=!0),e){if(i.validateAttributes!==!1){P3(e,n);const o=e.extensions?.KHR_lightmap;if(o&&i.validateLightmapAttributes!==!1){const a=ki(o.lightmapTexture);$((a===0||a===1)&&_t(n,a===0?"TEXCOORD_0":"TEXCOORD_1"))}}i.transmissionFramebuffer&&e.extensions?.KHR_materials_transmission&&(r.defines.USE_TRANSMISSION_FRAMEBUFFER=!0),B3(t,e,r,n,i.gltf,i.materialResourcesOnly)}return r}function P3(t,e){const n=md(t,0);n.length>0&&!_t(e,"TEXCOORD_0")&&D.warn(`glTF material uses ${n.join(", ")} but primitive is missing TEXCOORD_0; textured shading will sample the default UV coordinates`)();const i=md(t,1);if(i.length>0&&!_t(e,"TEXCOORD_1")&&D.warn(`glTF material uses ${i.join(", ")} with TEXCOORD_1 but primitive is missing TEXCOORD_1; those textures will be skipped`)(),!!(t.unlit||t.extensions?.KHR_materials_unlit)||_t(e,"NORMAL"))return;const s=t.normalTexture?"lit PBR shading with normalTexture":"lit PBR shading";D.warn(`glTF primitive is missing NORMAL while using ${s}; shading will fall back to geometric normals`)()}function md(t,e){const n=[];for(const i of b3()){const r=N3(t,i.pathSegments);r&&ki(r)===e&&n.push(i.displayName)}return n}function _t(t,e){return E3[e].some(n=>!!t[n])}function N3(t,e){let n=t;for(const i of e)if(n=n?.[i],!n)return null;return n}function B3(t,e,n,i,r,s=!1){if(n.parameters.cullMode=e.doubleSided?"none":"back",n.defines.DOUBLE_SIDED=!!e.doubleSided,n.uniforms.unlit=!!(e.unlit||e.extensions?.KHR_materials_unlit),e.pbrMetallicRoughness&&D3(t,e.pbrMetallicRoughness,n,i,r),e.normalTexture){Ve(t,e.normalTexture,"pbr_normalSampler",n,{featureOptions:{define:"HAS_NORMALMAP",enabledUniformName:"normalMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"normal"});const{scale:o=1}=e.normalTexture;n.uniforms.normalScale=o}if(e.occlusionTexture){Ve(t,e.occlusionTexture,"pbr_occlusionSampler",n,{featureOptions:{define:"HAS_OCCLUSIONMAP",enabledUniformName:"occlusionMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"occlusion"});const{strength:o=1}=e.occlusionTexture;n.uniforms.occlusionStrength=o}switch(n.uniforms.emissiveFactor=e.emissiveFactor||[0,0,0],e.emissiveTexture&&Ve(t,e.emissiveTexture,"pbr_emissiveSampler",n,{featureOptions:{define:"HAS_EMISSIVEMAP",enabledUniformName:"emissiveMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"emissive"}),U3(t,e.extensions,n,r,i,s),e.alphaMode||"OPAQUE"){case"OPAQUE":n.defines.ALPHA_OPAQUE=!0;break;case"MASK":{const{alphaCutoff:o=.5}=e;n.defines.ALPHA_CUTOFF=!0,n.uniforms.alphaCutoffEnabled=!0,n.uniforms.alphaCutoff=o;break}case"BLEND":n.uniforms.alphaBlendEnabled=!0,D.warn("glTF BLEND alphaMode might not work well because it requires mesh sorting")(),O3(n);break}}function O3(t){t.parameters.blend=!0,t.parameters.depthWriteEnabled=!1,t.parameters.blendColorOperation="add",t.parameters.blendColorSrcFactor="src-alpha",t.parameters.blendColorDstFactor="one-minus-src-alpha",t.parameters.blendAlphaOperation="add",t.parameters.blendAlphaSrcFactor="one",t.parameters.blendAlphaDstFactor="one-minus-src-alpha",t.glParameters.blend=!0,t.glParameters.depthMask=!1,t.glParameters.blendEquation=ve.FUNC_ADD,t.glParameters.blendFunc=[ve.SRC_ALPHA,ve.ONE_MINUS_SRC_ALPHA,ve.ONE,ve.ONE_MINUS_SRC_ALPHA]}function F3(t){t.parameters.blend=!0,t.parameters.depthWriteEnabled=!1,t.parameters.blendColorOperation="add",t.parameters.blendColorSrcFactor="one",t.parameters.blendColorDstFactor="one-minus-src-alpha",t.parameters.blendAlphaOperation="add",t.parameters.blendAlphaSrcFactor="one",t.parameters.blendAlphaDstFactor="one-minus-src-alpha",t.glParameters.blend=!0,t.glParameters.depthMask=!1,t.glParameters.blendEquation=ve.FUNC_ADD,t.glParameters.blendFunc=[ve.ONE,ve.ONE_MINUS_SRC_ALPHA,ve.ONE,ve.ONE_MINUS_SRC_ALPHA]}function D3(t,e,n,i,r){e.baseColorTexture&&Ve(t,e.baseColorTexture,"pbr_baseColorSampler",n,{featureOptions:{define:"HAS_BASECOLORMAP",enabledUniformName:"baseColorMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"baseColor"}),n.uniforms.baseColorFactor=e.baseColorFactor||[1,1,1,1],e.metallicRoughnessTexture&&Ve(t,e.metallicRoughnessTexture,"pbr_metallicRoughnessSampler",n,{featureOptions:{define:"HAS_METALROUGHNESSMAP",enabledUniformName:"metallicRoughnessMapEnabled"},gltf:r,attributes:i,textureTransformSlot:"metallicRoughness"});const{metallicFactor:s=1,roughnessFactor:o=1}=e;n.uniforms.metallicRoughnessValues=[s,o]}function U3(t,e,n,i,r={},s=!1){if(!e)return;const o=e.KHR_lightmap;if(o){const c=o.intensity??1;$(Number.isFinite(c)&&c>=0),n.uniforms.lightmapIntensity=c,n.uniforms.lightmapUVSet=ki(o.lightmapTexture),n.uniforms.lightmapUVTransform=new Hn(Mr(Ro(o.lightmapTexture))),!s&&Object.keys(r).length>0&&Ve(t,o.lightmapTexture,"pbr_lightmapSampler",n,{gltf:i,attributes:r,featureOptions:{define:"HAS_LIGHTMAP",enabledUniformName:"lightmapMapEnabled"}})}V3(e)&&(n.defines.USE_MATERIAL_EXTENSIONS=!0),k3(t,e.KHR_materials_specular,n,i,r),$3(e.KHR_materials_ior,n),z3(t,e.EXT_materials_bump,n,i,r),G3(t,e.KHR_materials_transmission,n,i,r),gd(t,e.KHR_materials_diffuse_transmission,n,i,r),H3(t,e.KHR_materials_volume,n,i,r),yd(t,e.KHR_materials_volume_scatter,e.KHR_materials_volume,n,i,r);const a=e.KHR_materials_scatter;if(a&&e.KHR_materials_transmission){a.scatterStrengthTexture&&gd(t,{diffuseTransmissionTexture:a.scatterStrengthTexture},n,i,r),$(!e.KHR_materials_unlit&&!e.KHR_materials_diffuse_transmission&&!e.KHR_materials_pbrSpecularGlossiness);const c=a.scatterStrengthFactor??0,l=a.scatterAnisotropy??0;$(Number.isFinite(c)&&c>=0&&c<=1),$(Number.isFinite(l)&&l>-1&&l<1),n.defines.HAS_MATERIAL_SCATTER=!0,n.uniforms.scatterStrengthFactor=c,yd(t,a,{},n,i,r),n.uniforms.scatterAnisotropy=l,n.uniforms.multiscatterColorFactor=a.multiscatterColorFactor??a.multiscatterColor??[1,1,1]}j3(e.KHR_materials_dispersion,n),W3(t,e.KHR_materials_clearcoat,n,i,r),K3(t,e.KHR_materials_sheen,n,i,r),q3(t,e.KHR_materials_iridescence,n,i,r),X3(t,e.KHR_materials_anisotropy,n,i,r),Y3(e.KHR_materials_emissive_strength,n)}function V3(t){return!!(t.KHR_materials_specular||t.KHR_materials_ior||t.EXT_materials_bump||t.KHR_materials_transmission||t.KHR_materials_diffuse_transmission||t.KHR_materials_volume||t.KHR_materials_volume_scatter||t.KHR_materials_dispersion||t.KHR_materials_clearcoat||t.KHR_materials_sheen||t.KHR_materials_iridescence||t.KHR_materials_anisotropy)}function k3(t,e,n,i,r={}){e&&(e.specularColorFactor&&(n.uniforms.specularColorFactor=e.specularColorFactor),e.specularFactor!==void 0&&(n.uniforms.specularIntensityFactor=e.specularFactor),e.specularColorTexture&&Ve(t,e.specularColorTexture,"pbr_specularColorSampler",n,{featureOptions:{define:"HAS_SPECULARCOLORMAP",enabledUniformName:"specularColorMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"specularColor"}),e.specularTexture&&Ve(t,e.specularTexture,"pbr_specularIntensitySampler",n,{featureOptions:{define:"HAS_SPECULARINTENSITYMAP",enabledUniformName:"specularIntensityMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"specularIntensity"}))}function $3(t,e){t?.ior!==void 0&&(e.uniforms.ior=t.ior)}function G3(t,e,n,i,r={}){e&&(e.transmissionFactor!==void 0&&(n.uniforms.transmissionFactor=e.transmissionFactor),e.transmissionTexture&&Ve(t,e.transmissionTexture,"pbr_transmissionSampler",n,{featureOptions:{define:"HAS_TRANSMISSIONMAP",enabledUniformName:"transmissionMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"transmission"}),!n.defines.USE_TRANSMISSION_FRAMEBUFFER&&((e.transmissionFactor??0)>0||e.transmissionTexture)&&(D.warn("KHR_materials_transmission uses a premultiplied-alpha blending approximation and may require mesh sorting")(),F3(n)))}function z3(t,e,n,i,r={}){e&&(n.uniforms.bumpFactor=Math.max(e.bumpFactor??1,0),e.bumpTexture&&Ve(t,e.bumpTexture,"pbr_bumpSampler",n,{featureOptions:{define:"HAS_BUMPMAP",enabledUniformName:"bumpMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"bump"}))}function gd(t,e,n,i,r={}){e&&(n.uniforms.diffuseTransmissionFactor=Math.min(Math.max(e.diffuseTransmissionFactor??0,0),1),n.uniforms.diffuseTransmissionColorFactor=e.diffuseTransmissionColorFactor||[1,1,1],e.diffuseTransmissionTexture&&Ve(t,e.diffuseTransmissionTexture,"pbr_diffuseTransmissionSampler",n,{featureOptions:{define:"HAS_DIFFUSETRANSMISSIONMAP",enabledUniformName:"diffuseTransmissionMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"diffuseTransmission"}),e.diffuseTransmissionColorTexture&&Ve(t,e.diffuseTransmissionColorTexture,"pbr_diffuseTransmissionColorSampler",n,{featureOptions:{define:"HAS_DIFFUSETRANSMISSIONCOLORMAP",enabledUniformName:"diffuseTransmissionColorMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"diffuseTransmissionColor"}))}function H3(t,e,n,i,r={}){e&&(e.thicknessFactor!==void 0&&(n.uniforms.thicknessFactor=e.thicknessFactor),e.thicknessTexture&&Ve(t,e.thicknessTexture,"pbr_thicknessSampler",n,{featureOptions:{define:"HAS_THICKNESSMAP"},gltf:i,attributes:r,textureTransformSlot:"thickness"}),e.attenuationDistance!==void 0&&(n.uniforms.attenuationDistance=e.attenuationDistance),e.attenuationColor&&(n.uniforms.attenuationColor=e.attenuationColor))}function yd(t,e,n,i,r,s={}){!e||!n||(i.uniforms.multiscatterColorFactor=e.multiscatterColorFactor||e.multiscatterColor||[0,0,0],i.uniforms.scatterAnisotropy=Math.min(Math.max(e.scatterAnisotropy??0,-.999),.999),e.multiscatterColorTexture&&Ve(t,e.multiscatterColorTexture,"pbr_multiscatterColorSampler",i,{featureOptions:{define:"HAS_MULTISCATTERCOLORMAP",enabledUniformName:"multiscatterColorMapEnabled"},gltf:r,attributes:s,textureTransformSlot:"multiscatterColor"}))}function j3(t,e){t?.dispersion!==void 0&&(e.uniforms.dispersion=Math.max(t.dispersion,0))}function W3(t,e,n,i,r={}){e&&(e.clearcoatFactor!==void 0&&(n.uniforms.clearcoatFactor=e.clearcoatFactor),e.clearcoatRoughnessFactor!==void 0&&(n.uniforms.clearcoatRoughnessFactor=e.clearcoatRoughnessFactor),e.clearcoatTexture&&Ve(t,e.clearcoatTexture,"pbr_clearcoatSampler",n,{featureOptions:{define:"HAS_CLEARCOATMAP",enabledUniformName:"clearcoatMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"clearcoat"}),e.clearcoatRoughnessTexture&&Ve(t,e.clearcoatRoughnessTexture,"pbr_clearcoatRoughnessSampler",n,{featureOptions:{define:"HAS_CLEARCOATROUGHNESSMAP",enabledUniformName:"clearcoatRoughnessMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"clearcoatRoughness"}),e.clearcoatNormalTexture&&Ve(t,e.clearcoatNormalTexture,"pbr_clearcoatNormalSampler",n,{featureOptions:{define:"HAS_CLEARCOATNORMALMAP"},gltf:i,attributes:r,textureTransformSlot:"clearcoatNormal"}))}function K3(t,e,n,i,r={}){e&&(e.sheenColorFactor&&(n.uniforms.sheenColorFactor=e.sheenColorFactor),e.sheenRoughnessFactor!==void 0&&(n.uniforms.sheenRoughnessFactor=e.sheenRoughnessFactor),e.sheenColorTexture&&Ve(t,e.sheenColorTexture,"pbr_sheenColorSampler",n,{featureOptions:{define:"HAS_SHEENCOLORMAP",enabledUniformName:"sheenColorMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"sheenColor"}),e.sheenRoughnessTexture&&Ve(t,e.sheenRoughnessTexture,"pbr_sheenRoughnessSampler",n,{featureOptions:{define:"HAS_SHEENROUGHNESSMAP",enabledUniformName:"sheenRoughnessMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"sheenRoughness"}))}function q3(t,e,n,i,r={}){e&&(e.iridescenceFactor!==void 0&&(n.uniforms.iridescenceFactor=e.iridescenceFactor),e.iridescenceIor!==void 0&&(n.uniforms.iridescenceIor=e.iridescenceIor),(e.iridescenceThicknessMinimum!==void 0||e.iridescenceThicknessMaximum!==void 0)&&(n.uniforms.iridescenceThicknessRange=[e.iridescenceThicknessMinimum??100,e.iridescenceThicknessMaximum??400]),e.iridescenceTexture&&Ve(t,e.iridescenceTexture,"pbr_iridescenceSampler",n,{featureOptions:{define:"HAS_IRIDESCENCEMAP",enabledUniformName:"iridescenceMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"iridescence"}),e.iridescenceThicknessTexture&&Ve(t,e.iridescenceThicknessTexture,"pbr_iridescenceThicknessSampler",n,{featureOptions:{define:"HAS_IRIDESCENCETHICKNESSMAP"},gltf:i,attributes:r,textureTransformSlot:"iridescenceThickness"}))}function X3(t,e,n,i,r={}){e&&(e.anisotropyStrength!==void 0&&(n.uniforms.anisotropyStrength=e.anisotropyStrength),e.anisotropyRotation!==void 0&&(n.uniforms.anisotropyRotation=e.anisotropyRotation),e.anisotropyTexture&&Ve(t,e.anisotropyTexture,"pbr_anisotropySampler",n,{featureOptions:{define:"HAS_ANISOTROPYMAP",enabledUniformName:"anisotropyMapEnabled"},gltf:i,attributes:r,textureTransformSlot:"anisotropy"}))}function Y3(t,e){t?.emissiveStrength!==void 0&&(e.uniforms.emissiveStrength=t.emissiveStrength)}function Ve(t,e,n,i,r={}){const{featureOptions:s={},gltf:o,attributes:a={},textureTransformSlot:c}=r,{define:l,enabledUniformName:u}=s,f=ki(e);if(f>1){D.warn(`Skipping ${String(n)} because ${f} is not supported; only TEXCOORD_0 and TEXCOORD_1 are currently available`)();return}if(f===1&&!_t(a,"TEXCOORD_1")){D.warn(`Skipping ${String(n)} because it requires TEXCOORD_1 but the primitive does not provide TEXCOORD_1`)();return}const h=J3(e,o),d=h.texture?.source?.image;if(!d){D.warn(`Skipping unresolved glTF texture for ${String(n)}`)();return}const p={id:h.uniformName||h.id,sampler:{addressModeU:"repeat",addressModeV:"repeat",minFilter:"linear",magFilter:"linear",...A3(h.texture.sampler)}},m=h.texture;let g=i.textureCache?.get(m);if(g||(g=Z3(t,d,p),i.textureOwner&&g.transferOwnershipTo(i.textureOwner),i.textureCache?.set(m,g),i.generatedTextures.push(g)),i.bindings[n]=g,l&&(i.defines[l]=!0),u&&(i.uniforms[u]=!0),c){const b=_u(c);i.uniforms[b.uvSetUniform]=f,i.uniforms[b.uvTransformUniform]=Mr(Ro(e))}}function Z3(t,e,n){if("compressed"in e)return eL(t,e,{id:n.id,sampler:n.sampler});const i=n.width!==void 0&&n.height!==void 0?{width:n.width,height:n.height}:t.getExternalImageSize(e),r=n.sampler.mipmapFilter==="nearest"||n.sampler.mipmapFilter==="linear",s=r?t.getMipLevelCount(i.width,i.height):1,o=t.createTexture({id:n.id,sampler:n.sampler,width:i.width,height:i.height,mipLevels:s,...r?{usage:ue.SAMPLE|ue.RENDER|ue.COPY_DST|ue.COPY_SRC}:{},...n.colorSpace?{format:n.colorSpace==="srgb"?"rgba8unorm-srgb":"rgba8unorm"}:{},data:e});return s>1&&(t.type==="webgl"?o.generateMipmapsWebGL():t.type==="webgpu"&&t.generateMipmapsWebGPU(o)),o}function J3(t,e){if(t.texture||t.index===void 0||!e?.textures)return t;const n=e.textures[t.index];return n?"texture"in n&&n.texture?{...n,...t,texture:n.texture}:"source"in n?{...t,texture:n}:t:t}function Cs(t,e){return t.createTexture({...e,format:"rgba8unorm",width:1,height:1,mipLevels:1})}function bd(t){return t.textureFormat}function Q3(t,e,n){const{blockWidth:i=1,blockHeight:r=1}=tn.getInfo(n);let s=1;for(let o=1;;o++){const a=Math.max(1,t>>o),c=Math.max(1,e>>o);if(a<i||c<r)break;s++}return s}function eL(t,e,n){let i;if(Array.isArray(e.data)&&e.data[0]?.data?i=e.data:"mipmaps"in e&&Array.isArray(e.mipmaps)?i=e.mipmaps:i=[],i.length===0||!i[0]?.data)return D.warn("createCompressedTexture: compressed image has no valid mip levels, creating fallback")(),Cs(t,n);const r=i[0],s=r.width??e.width??0,o=r.height??e.height??0;if(s<=0||o<=0)return D.warn("createCompressedTexture: base level has invalid dimensions, creating fallback")(),Cs(t,n);const a=bd(r);if(!a)return D.warn("createCompressedTexture: compressed image has no textureFormat, creating fallback")(),Cs(t,n);if(!t.isTextureFormatSupported(a))return D.warn(`createCompressedTexture: ${t.type} device does not support '${a}', creating fallback`)(),Cs(t,n);const c=Q3(s,o,a),l=Math.min(i.length,c);let u=1;for(let h=1;h<l;h++){const d=i[h];if(!d.data||d.width<=0||d.height<=0){D.warn(`createCompressedTexture: mip level ${h} has invalid data/dimensions, truncating`)();break}const p=bd(d);if(p&&p!==a){D.warn(`createCompressedTexture: mip level ${h} format '${p}' differs from base '${a}', truncating`)();break}const m=Math.max(1,s>>h),g=Math.max(1,o>>h);if(d.width!==m||d.height!==g){D.warn(`createCompressedTexture: mip level ${h} dimensions ${d.width}x${d.height} don't match expected ${m}x${g}, truncating`)();break}u++}const f=t.createTexture({...n,format:a,usage:ue.TEXTURE|ue.COPY_DST,width:s,height:o,mipLevels:u,data:r.data});for(let h=1;h<u;h++)f.writeData(i[h].data,{width:i[h].width,height:i[h].height,mipLevel:h});return f}const tL={properties:null,billboards:null,publishedTransforms:null,storageSkinPalettes:!1,modelOptions:{},scenegraphGPUAnimation:null,pbrDebug:!1,transmissionFramebuffer:!1,imageBasedLightingEnvironment:void 0,lights:!0,useTangents:!1,useByteColors:!0,strictExtensions:!1,excludeGaussianSplatPrimitives:!1};function nL(t,e,n={},i,r){const s=new Set,o=new Map,a={...tL,...n,generatedTextures:s,textureCache:new Map,geometryOwner:i,nodeOwner:r,geometryCache:new Map,materialInstances:o},c=!!a.modelOptions?.userData?.gltfAnimatedCrowd,l=new yu(t,{modules:[bl]}),u=(e.materials||[]).map((y,_)=>bu(t,{id:lL(y,_),parsedPPBRMaterial:Dc(t,y,{TEXCOORD_1:!0},{...a,gltf:e,validateAttributes:!1,materialResourcesOnly:!0}),materialFactory:l,resourceOwner:i})),f=new Map;(e.materials||[]).forEach((y,_)=>{f.set(y.id,u[_])});const h=new Map;e.meshes.forEach((y,_)=>{const x=Uc(t,y,e,f,{...a,validateLightmapAttributes:!1});h.set(y.id,x)});const d=new Map,p=new Map,m=new Set,g=new Set,b=new Map;e.nodes.forEach((y,_)=>{const x=iL(t,y,a);d.set(_,x),p.set(y.id,x)}),e.nodes.forEach((y,_)=>{if(d.get(_).add((y.children??[]).map(({id:x})=>{const w=p.get(x);if(!w)throw new Error(`Cannot find child ${x} of node ${_}`);return b.set(w,d.get(_)),w})),y.mesh){const x=y.mesh,w=m3(e,y),T=y.extensions?.KHR_lightmap;T&&_3(T,x.primitives.length);for(const[G,A]of x.primitives.entries()){const E=T?.lightmaps.find(R=>R.primitive===G)||A.material?.extensions?.KHR_lightmap;if(E){const R=ki(E.lightmapTexture);$((R===0||R===1)&&!!A.attributes[`TEXCOORD_${R}`])}}const C=x.primitives.some(G=>!!G.targets?.length),P=m.has(x.id)&&(t.type==="webgpu"||c||C||a.scenegraphGPUAnimation||y.skin!==void 0||g.has(x.id)),N=h.get(x.id),O=T||w||P?Uc(t,x,e,f,a,w||void 0,T):N;if(!O)throw new Error(`Cannot find mesh child ${x.id} of node ${_}`);const B=d.get(_);if(B.add(O),B.userData.gltfMesh=O,O===N&&(m.add(x.id),y.skin!==void 0&&g.add(x.id)),C){const G=x.primitives.find(E=>E.targets?.length)?.targets?.length||0,A=y.weights||x.weights||new Array(G).fill(0);B.userData.morphMeshes=[O],a.scenegraphGPUAnimation||c?B.userData.morphWeights=[...A]:Sp(B,A)}}});const v=e.scenes.map(y=>{const _=(y.nodes||[]).map(({id:x})=>{const w=p.get(x);if(!w)throw new Error(`Cannot find child ${x} of scene ${y.name||y.id}`);return w});return new Ee({owner:r,id:y.name||y.id,children:_})});for(const[y,_]of e.nodes.entries()){const x=d.get(y),w=x.userData.gltfMesh;if(!(w instanceof Ee))continue;const T=Ba(x,b),C=_.skin===void 0?void 0:e.skins?.[Ey(e,_.skin)];let L;if(C?.joints.length)if(C.skeleton!==void 0){const P=d.get(C.skeleton);P&&(L=Ba(P,b))}else for(const P of C.joints){const N=d.get(P);if(!N)continue;const O=Ba(N,b);if(!L)L=O;else{let B=0;for(;B<L.length&&L[B]===O[B];)B++;L.length=B}}Ly(w,T,L,T.length)}return{scenes:v,materials:u,gltfMeshIdToNodeMap:h,gltfNodeIdToNodeMap:p,gltfNodeIndexToNodeMap:d,generatedTextures:s,materialInstances:o}}function Ba(t,e){const n=[t];let i=e.get(t);for(;i;)n.push(i),i=e.get(i);return n.reverse()}function Ly(t,e,n,i){const r=[...e,t];if(t instanceof Ee)for(const s of t.children)Ly(s,r,n,i);else t instanceof nn&&t.model instanceof gu&&t.model.topology.startsWith("triangle")&&(t.model.windingPath?t.model.sharedWinding=!0:(t.model.skeletonWinding=!!(t.model.usesSkin&&n),t.model.windingPath=t.model.usesSkin&&n?[...n,...r.slice(i)]:r),t.model.instanceMirrored=!!(t.instanceMatrices?.length&&new Q(t.instanceMatrices[0]).determinant()<0))}function Dc(t,e,n,i){const r=R3(t,e,n,{...i,textureOwner:i.geometryOwner});for(const s of r.generatedTextures)i.generatedTextures.add(s);return r}function iL(t,e,n){return new Ee({owner:n.nodeOwner,id:e.name||e.id,children:[],matrix:e.matrix,display:e.extensions?.KHR_node_visibility?.visible!==!1,selectable:e.extensions?.KHR_node_selectability?.selectable!==!1,hoverable:e.extensions?.KHR_node_hoverability?.hoverable!==!1,position:e.translation,rotation:e.rotation,scale:e.scale})}function Uc(t,e,n,i,r,s,o,a){const c=e.primitives||[],l=s&&x3(s);if(l)return $(!!o?.lightmaps.length||c.some(m=>m.material?.extensions?.KHR_lightmap)),new Ee({owner:r.nodeOwner,id:e.name||e.id,children:l.map((m,g)=>new Ee({owner:r.nodeOwner,matrix:s.matrices[g],children:[Uc(t,e,n,i,r,void 0,o,m)]}))});let u,f;const h=m=>!s||(m.mode??4)<4?[s]:r.modelOptions?.parameters?.blend||m.material?.alphaMode==="BLEND"||m.material?.extensions?.KHR_materials_transmission||m.extensions?.KHR_materials_variants?(f??=hd(s,!0),f):(u??=hd(s,!1),u),d=c.flatMap((m,g)=>{if(r.excludeGaussianSplatPrimitives&&m.extensions?.KHR_gaussian_splatting)return[];const b=h(m).map(v=>rL({device:t,gltfPrimitive:m,primitiveIndex:g,gltfMesh:e,gltf:n,gltfMaterialIdToMaterialMap:i,options:r,instancing:v,nodeLightmap:o,lightmapInstance:a}));if(b.length>1){const v=vo(),y=new Q;for(const _ of b){const x=_.getBounds();x&&_o(v,x,y)}if(el(v))for(const _ of b)_.model instanceof gu&&(_.model.windingBatchBounds=v)}return b});return new Ee({owner:r.nodeOwner,id:e.name||e.id,children:d})}function rL({device:t,gltfPrimitive:e,primitiveIndex:n,gltfMesh:i,gltf:r,gltfMaterialIdToMaterialMap:s,options:o,instancing:a,nodeLightmap:c,lightmapInstance:l}){const u=e.name||`${i.name||i.id}-primitive-${n}`,f=aL(e.attributes),h=w3(e.mode??4,e.indices?.value,f),d=cL(u,e,h),p=d.vertexCount,m=oL(e,r,d),g=c?.lightmaps.find(C=>C.primitive===n),b=g?{...e.material,extensions:{...e.material?.extensions,KHR_lightmap:g}}:e.material,v=Dc(t,b,d.attributes,{...o,gltf:r});if(l&&b?.extensions?.KHR_lightmap){const C=dd(b.extensions.KHR_lightmap,l);v.uniforms.lightmapUVTransform=C.transform,v.uniforms.lightmapIntensity=C.intensity}const y=e.extensions?.KHR_materials_variants?.mappings||[],_=y.map(C=>typeof C.material=="number"?r.materials[C.material]:C.material);o.transmissionFramebuffer&&_.some(C=>C?.extensions?.KHR_materials_transmission)&&(v.defines.USE_MATERIAL_EXTENSIONS=!0,v.defines.USE_TRANSMISSION_FRAMEBUFFER=!0);const x=b?.alphaMode??"OPAQUE";_.some(C=>(C?.alphaMode??"OPAQUE")!==x)&&(delete v.defines.ALPHA_OPAQUE,_.some(C=>C?.alphaMode==="MASK")&&(v.defines.ALPHA_CUTOFF=!0),v.defines.ALPHA_VARIANTS=!0);let w;o.geometryOwner&&!m&&o.modelOptions?.geometry===void 0&&(w=o.geometryCache.get(e),w||(w=fc(t,d,{owner:o.geometryOwner}),o.geometryCache.set(e,w)));const T=f3(t,{id:u,geometry:d,gpuGeometry:w,resourceOwner:o.geometryOwner,nodeOwner:o.nodeOwner,material:!b?.extensions?.KHR_lightmap&&e.material&&s.get(e.material.id)||null,parsedPPBRMaterial:v,modelOptions:o.modelOptions,scenegraphGPUAnimation:o.scenegraphGPUAnimation??void 0,publishedTransforms:o.publishedTransforms??void 0,vertexCount:p,bounds:[e.attributes.POSITION.min,e.attributes.POSITION.max],instanceMatrices:a?.matrices,usesLargeSkinPalette:o.storageSkinPalettes&&t.type==="webgpu"||sL(e.attributes.JOINTS_0,e.attributes.JOINTS_1),morphTargets:m?.targets});if(v.defines.USE_TRANSMISSION_FRAMEBUFFER&&(T.userData.gltfTransmissionFramebuffer=!0),e.material&&T.model.material){const C=r.materials.findIndex(L=>L.id===e.material.id);vd(o.materialInstances,C,T.model.material)}if(a&&(T.userData.gltfInstancing=a),y.length){const C=new Map;for(const[L,P]of y.entries()){const N=_[L],O=g?{...N,extensions:{...N?.extensions,KHR_lightmap:g}}:N;let B=O&&s.get(O.id);if(!B)continue;const G=Dc(t,O,d.attributes,{...o,gltf:r});if(O.extensions?.KHR_lightmap){if(l){const A=dd(O.extensions.KHR_lightmap,l);G.uniforms.lightmapUVTransform=A.transform,G.uniforms.lightmapIntensity=A.intensity}B=bu(t,{parsedPPBRMaterial:G,resourceOwner:o.geometryOwner})}vd(o.materialInstances,r.materials.indexOf(N),B);for(const A of P.variants||[])C.set(A,{material:B,parameters:{...T.model.parameters,blend:o.modelOptions?.parameters?.blend??!1,...G.parameters,depthWriteEnabled:O.alphaMode!=="BLEND",cullMode:O.doubleSided?"none":"back"}})}T.userData.gltfMaterialVariants={defaultMaterial:T.model.material,defaultParameters:{...T.model.parameters},mappings:C}}return m&&(T.userData.morphTargets=m),T}function sL(...t){for(const e of t)if(e){if(e.max?.some(n=>n>=hn))return!0;for(let n=0;n<(e.value?.length||0);n++)if(e.value[n]>=hn)return!0}return!1}function oL(t,e,n){if(!t.targets?.length)return;const i={};for(const s of["POSITION","NORMAL","TANGENT"]){const o=n.attributes[s]?.value;o instanceof Float32Array&&(i[s]=new Float32Array(o))}const r=t.targets.map(s=>{const o={};for(const a of["POSITION","NORMAL","TANGENT"]){const c=s[a],l=typeof c=="number"?e.accessors[c]:c;l?.value&&ArrayBuffer.isView(l.value)&&(o[a]=nl(l))}return o});return{geometry:n,baseAttributes:i,targets:r}}function aL(t){let e=1/0;for(const n of Object.values(t))if(n){const{value:i,size:r,components:s}=n,o=r??s;i?.length!==void 0&&o>=1&&(e=Math.min(e,i.length/o))}if(!Number.isFinite(e))throw new Error("Could not determine vertex count from attributes");return e}function cL(t,e,n){const i={};for(const[r,s]of Object.entries(e.attributes)){const{components:o,size:a,value:c,normalized:l}=s,u=r==="POSITION"||r==="NORMAL"||r==="TANGENT",f=!!(e.targets?.length&&u);i[r]={size:a??o,value:f?nl({value:c,normalized:l}):c,normalized:f?!1:l}}return new tl({id:t,topology:n.topology,indices:n.indices??e.indices?.value,attributes:i})}function lL(t,e){return t.name||t.id||`material-${e}`}function vd(t,e,n){if(e<0)return;const i=t.get(e)||[];i.includes(n)||i.push(n),t.set(e,i)}function uL(t,e,n){if(!n.length)return[];const i=hL(t),r=[];for(const s of t){const o=fL(s),a=o===void 0?void 0:n[o];if(!a)continue;const c=[];let l=s;for(;l&&c.length<t.length;){const u=e.get(l.id);if(!u)break;c.push(u),l=i.get(l.id)}l||r.push({path:c.reverse(),definition:a})}return r}function fL(t){return t.light??t.extensions?.KHR_lights_punctual?.light}function hL(t){const e=new Map;for(const n of t)for(const i of n.children||[])e.set(i.id,n);return e}class dL extends zM{animation;sourceClip;materials;materialTextureTransformState;constructor(e){const n=new Map,i=e.animation.name||"unnamed",r=new Zc({name:i,tracks:e.animation.channels.map(s=>pL(s,e,n))});super(e.evaluateNodeTransforms===!1?ux(r):r,e.mixer),this.sourceClip=r,this.animation=e.animation,this.materials=e.materials||[],this.materialTextureTransformState=n}}function pL(t,e,n){const i=yL(t.sampler.interpolation);if(t.type==="property"){if(!e.properties)throw new Error(`Missing runtime property adapter for ${t.pointer}`);return new cr({name:t.pointer,times:t.sampler.input,values:t.sampler.output,interpolation:i,valueType:t.pointer.endsWith("/inertiaOrientation")?"quaternion":"vector",binding:QM(e.properties,t.pointer)})}if(t.type==="node")return new cr({name:`${t.targetNodeId}.${t.path}`,times:t.sampler.input,values:t.sampler.output,interpolation:i,valueType:t.path==="rotation"?"quaternion":"vector",binding:wp(mL(e.gltfNodeIdToNodeMap,t.targetNodeId),t.path,{id:`node:${t.targetNodeId}:${t.path}`,onVisibilityChange:e.onVisibilityChange})});if(t.type==="camera"||t.type==="light"){const s=t.type==="camera"?(e.cameras||[])[t.targetCameraIndex]?.[t.projection]:(e.lightDefinitions||[])[t.targetLightIndex];if(!s)throw new Error(`Cannot find animation target ${t.pointer}`);let o=s;return t.type==="light"&&(t.property==="innerConeAngle"||t.property==="outerConeAngle")&&(s.spot||={},o=s.spot),new cr({name:t.pointer,times:t.sampler.input,values:t.sampler.output,interpolation:i,binding:WM(o,t.property,{id:t.pointer,component:t.type==="light"?t.component:void 0,onChange:t.type==="light"?e.onLightChange:void 0})})}const r=(e.materials||[])[t.targetMaterialIndex];if(!r)throw new Error(`Cannot find animation target material ${t.targetMaterialIndex} for ${t.pointer}`);return new cr({name:t.pointer,times:t.sampler.input,values:t.sampler.output,interpolation:i,binding:t.type==="material"?HM([...new Set([r,...e.materialInstances?.get(t.targetMaterialIndex)||[]])],t,t.pointer):jM([...new Set([r,...e.materialInstances?.get(t.targetMaterialIndex)||[]])],{...t,uniform:_u(t.textureSlot).uvTransformUniform},n,t.pointer)})}function mL(t,e){const n=t.get(e);if(!n)throw new Error(`Cannot find animation target node ${e}`);return n}class gL extends GM{constructor(e){const n=new Jc;super(e.animations.map((i,r)=>{const s=i.name||`Animation-${r}`;return new dL({properties:e.properties,gltfNodeIdToNodeMap:e.gltfNodeIdToNodeMap,onVisibilityChange:e.onVisibilityChange,cameras:e.cameras,lightDefinitions:e.lightDefinitions,onLightChange:e.onLightChange,materials:e.materials,materialInstances:e.materialInstances,evaluateNodeTransforms:e.evaluateNodeTransforms,mixer:n,animation:{name:s,channels:i.channels}})}),n,e)}}function yL(t){switch(t){case"STEP":case"LINEAR":case"CUBICSPLINE":return t;default:throw new Error(`Unsupported animation interpolation: ${t}`)}}const Oa=[.5,.2,.01],bL="MSFT_lod";function vL(t,e){const n=typeof e=="number"?e:t.nodes.findIndex(u=>u===e),i=t.nodes[n];if(!i)return null;const r=i.extensions?.[bL];if(!r)return null;$(Array.isArray(r.ids)&&r.ids.length>0);const s=[n,...r.ids],o=new Set;for(const u of s)$(Number.isSafeInteger(u)&&u>=0&&u<t.nodes.length&&!o.has(u)),o.add(u);const c=_L(i.extras)?.MSFT_screencoverage,l=SL(s.length,Array.isArray(c)?c:void 0);return s.map((u,f)=>({level:f,nodeIndex:u,node:t.nodes[u],screenCoverage:l[f]}))}function _L(t){return xL(t)?t:typeof t=="string"?Object.fromEntries(Object.entries(t)):{}}function xL(t){return typeof t=="object"&&t!==null}function SL(t,e){return Array.from({length:t},(n,i)=>{const r=e?.[i]??Oa[i]??Oa[Oa.length-1]/2**(i-2);return $(Number.isFinite(r)&&r>0&&r<=1),r})}function Ry(t){const e=/^(.*)\/(0|[1-9]\d*)$/.exec(t);if(e){const n=/\/(centerOfMass|inertiaDiagonal|linearVelocity|angularVelocity|size)$/.test(e[1])?3:/\/inertiaOrientation$/.test(e[1])?4:0;if(Number(e[2])<n)return Ry(e[1])}return/^(?:\/extensions\/KHR_implicit_shapes)?\/shapes\/\d+\/(sphere\/radius|box\/size|(?:capsule|cylinder)\/(height|radiusBottom|radiusTop)|plane\/(sizeX|sizeZ|doubleSided))$/.test(t)||/^\/nodes\/\d+\/extensions\/KHR_physics_rigid_bodies\/(motion\/(isKinematic|mass|centerOfMass|inertiaDiagonal|inertiaOrientation|linearVelocity|angularVelocity|gravityFactor)|joint\/enableCollision)$/.test(t)||/^\/extensions\/KHR_physics_rigid_bodies\/physicsMaterials\/\d+\/(staticFriction|dynamicFriction|restitution)$/.test(t)||/^\/extensions\/KHR_physics_rigid_bodies\/physicsJoints\/\d+\/(limits\/\d+\/(min|max|stiffness|damping)|drives\/\d+\/(maxForce|positionTarget|velocityTarget|stiffness|damping))$/.test(t)}const wL={supportLevel:"none",standardStatus:"unknown",comment:"Not currently listed in the luma.gl glTF extension support registry."},Py={KHR_physics_rigid_bodies:{supportLevel:"none",standardStatus:"draft",comment:"The optional @luma.gl/engine/gltf/physics adapter validates a pinned subset; ordinary scenegraph loading does not execute physics."},KHR_implicit_shapes:{supportLevel:"none",standardStatus:"draft",comment:"The optional physics adapter supports sphere/box colliders; shapes alone do not define rendering or simulation."},EXT_lights_area:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in AreaLightController feeds the shared Light API. PBR supports four rect/disk lights with LTC diffuse, isotropic GGX and clearcoat; disks use a 32-gon and other lobes retain numerical integration. No shadows or indirect light; strict loading does not claim full draft conformance."},KHR_lightmap:{supportLevel:"loader-only",standardStatus:"draft",comment:"Draft irradiance rendering supports UV0/UV1, node overrides and atlas instances through individual draws. Strict required-extension loading does not claim full draft conformance."},KHR_billboard:{supportLevel:"loader-only",standardStatus:"draft",comment:"Optional BillboardController supports an explicit full-axis profile. Constrained-axis semantics remain ambiguous; strict required-extension loading does not claim full support."},KHR_audio_emitter:{supportLevel:"parsed-and-wired",standardStatus:"draft",comment:"Opt-in AudioController provides Web Audio playback; the application owns context activation and listener updates."},KHR_audio_environment:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in listener selection, environment zones, emitter sends and impulse-response or approximate parametric reverb. Doppler, air absorption and listener graph hooks remain unsupported."},KHR_audio_graph:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in AudioController implements a processing and scheduled-source profile; animation pointers and general pulse-width synthesis remain unsupported."},KHR_draco_mesh_compression:{supportLevel:"built-in",standardStatus:"ratified",comment:"Decoded by loaders.gl before luma.gl builds the scenegraph."},EXT_meshopt_compression:{supportLevel:"built-in",standardStatus:"ratified",comment:"EXT meshopt-compressed buffer views are decoded by loaders.gl before rendering."},KHR_meshopt_compression:{supportLevel:"built-in",standardStatus:"release-candidate",comment:"Decoded by loaders.gl v5 before luma.gl builds the scenegraph."},KHR_mesh_quantization:{supportLevel:"built-in",standardStatus:"ratified",comment:"Loader-materialized quantized accessors retain their typed values and normalization."},EXT_mesh_features:{supportLevel:"loader-only",standardStatus:"unknown",comment:"Feature identifiers are decoded by loaders.gl; automatic rendering and picking are application-owned."},EXT_structural_metadata:{supportLevel:"loader-only",standardStatus:"unknown",comment:"Structural metadata is decoded by loaders.gl; automatic rendering and querying are application-owned."},KHR_gaussian_splatting:{supportLevel:"none",standardStatus:"ratified",comment:"A splat adapter exists, but ordinary glTF scene creation does not integrate it."},KHR_interactivity:{supportLevel:"none",standardStatus:"ratified",comment:"The subset interpreter is not integrated into ordinary glTF scene creation."},KHR_node_selectability:{supportLevel:"none",standardStatus:"ratified",comment:"Authored selection semantics are not wired into scene picking."},KHR_node_hoverability:{supportLevel:"none",standardStatus:"ratified",comment:"Authored hover semantics are not wired into pointer dispatch."},KHR_lights_punctual:{supportLevel:"built-in",standardStatus:"ratified",comment:"Parsed into luma.gl Light objects."},KHR_materials_unlit:{supportLevel:"built-in",standardStatus:"ratified",comment:"Unlit materials bypass the default lighting path."},KHR_materials_emissive_strength:{supportLevel:"built-in",standardStatus:"ratified",comment:"Applied by the stock PBR shader."},KHR_texture_basisu:{supportLevel:"built-in",standardStatus:"ratified",comment:"BasisU / KTX2 textures pass through when the device supports them."},KHR_texture_transform:{supportLevel:"built-in",standardStatus:"ratified",comment:"Per-slot UV transforms and animated pointers are applied at runtime; avoid duplicate legacy loader-side baking."},EXT_texture_webp:{supportLevel:"loader-only",standardStatus:"ratified",comment:"Texture source is resolved during load; final support depends on browser and device decode support."},EXT_texture_avif:{supportLevel:"none",standardStatus:"unknown",comment:"Source selection depends on the loaders.gl version and decoder; luma.gl does not independently resolve AVIF sources."},KHR_materials_specular:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now applies specular factors and textures to the dielectric F0 term."},KHR_materials_ior:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now drives dielectric reflectance from the glTF IOR value."},KHR_materials_transmission:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now applies transmission to the base layer and exposes transparency through alpha, without a scene-color refraction buffer."},KHR_materials_volume:{supportLevel:"built-in",standardStatus:"ratified",comment:"Thickness and attenuation now tint transmitted light in the stock shader."},KHR_materials_clearcoat:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now adds a secondary clearcoat specular lobe."},KHR_materials_sheen:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now adds a sheen lobe for cloth-like materials."},KHR_materials_iridescence:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now tints specular response with a view-dependent thin-film iridescence approximation."},KHR_materials_anisotropy:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now shapes highlights and IBL response with an anisotropy-direction approximation."},KHR_materials_pbrSpecularGlossiness:{supportLevel:"loader-only",standardStatus:"archived",comment:"Extension data can be loaded, but it is not translated into the default metallic-roughness material path."},KHR_materials_variants:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Primitive material variants can be selected and restored on the generated scenegraph."},EXT_mesh_gpu_instancing:{supportLevel:"built-in",standardStatus:"ratified",comment:"Accessor-backed instance transforms use one instanced draw per source primitive."},KHR_node_visibility:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Recursive node visibility controls rendered geometry, punctual lights, and animation."},KHR_animation_pointer:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Node transforms, morph weights and visibility, material factors, texture transforms, camera projections, and punctual lights are wired to runtime updates."},EXT_materials_bump:{supportLevel:"built-in",standardStatus:"draft",comment:"The experimental bump-map draft perturbs the canonical surface normal from a linear height texture."},KHR_materials_diffuse_transmission:{supportLevel:"built-in",standardStatus:"release-candidate",comment:"The Khronos release candidate adds energy-conserving back-lit diffuse transmission and independent color/factor textures."},KHR_materials_dispersion:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"The canonical PBR shader separates red, green, and blue transmission using wavelength-dependent refraction."},KHR_materials_scatter:{supportLevel:"loader-only",standardStatus:"draft",comment:"Thin-wall rendering supports transmission-gated forward/backward diffuse scattering, alpha strength textures and sRGB scatter color. Volumes use the draft-permitted surface approximation with sampled thickness; strict required-extension loading does not claim full draft conformance."},KHR_materials_volume_scatter:{supportLevel:"parsed-and-wired",standardStatus:"draft",comment:"The unratified volume-scattering draft is approximated per surface; random-walk and screen-space diffusion are not implemented."},KHR_xmp:{supportLevel:"none",standardStatus:"archived",comment:"Metadata payloads remain in the loaded glTF, but luma.gl does not interpret them."},KHR_xmp_json_ld:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"XMP packet references are available through scene metadata."},EXT_lights_image_based:{supportLevel:"none",standardStatus:"multi-vendor",comment:"Use loadPBREnvironment() or custom environment setup instead."},EXT_texture_video:{supportLevel:"none",standardStatus:"multi-vendor",comment:"Video textures are not created automatically by the stock pipeline."},MSFT_lod:{supportLevel:"parsed-and-wired",standardStatus:"vendor",comment:"Node levels are parsed and selected by opt-in animated crowds; material LOD and GPU-driven selection are not implemented."}};function Ny(t,e){const n=Array.from(IL(t)).sort(),i=new Set(t.extensionsRequired||[]),r=n.map(s=>{const o=Py[s]||wL,a=AL(s,o,t,e);return[s,{extensionName:s,required:i.has(s),supported:EL(a.supportLevel),supportLevel:a.supportLevel,standardStatus:o.standardStatus,comment:a.comment}]});return new Map(r)}function ML(t,e){return Array.from(Ny(t,e).values()).filter(n=>n.required&&!n.supported)}function TL(t,e){const n=ML(t,e);if(n.length)throw new Error(`Unsupported required glTF extensions: ${n.map(i=>i.extensionName).join(", ")}. ${n.map(i=>`${i.extensionName}: ${i.comment}`).join(" ")}`)}function AL(t,e,n,i){if(t!=="KHR_texture_basisu"||!i)return e;const s=CL(n).find(o=>o===null||!i.isTextureFormatSupported(o));return s===void 0?e:{supportLevel:"none",comment:s===null?`The ${i.type} device cannot use a BasisU texture whose transcoded GPU format is missing.`:`The ${i.type} device does not support the transcoded BasisU texture format '${s}'.`}}function CL(t){const e=[];for(const n of t.textures||[]){const i=n?.source?.image;if(!i?.compressed)continue;const r=Array.isArray(i.data)?i.data[0]:Array.isArray(i.mipmaps)?i.mipmaps[0]:void 0;e.push(r?.textureFormat??null)}return e}function By(t){return Py[t]||null}function IL(t){const e=t,n=new Set;return Is(n,t.extensionsUsed),Is(n,t.extensionsRequired),Is(n,e.extensionsRemoved),Is(n,Object.keys(t.extensions||{})),(e.lights?.length||(t.nodes||[]).some(i=>"light"in i))&&n.add("KHR_lights_punctual"),(t.materials||[]).some(i=>{const r=i;return r.unlit||r.extensions?.KHR_materials_unlit})&&n.add("KHR_materials_unlit"),n}function Is(t,e=[]){for(const n of e)t.add(n)}function EL(t){return t==="built-in"||t==="parsed-and-wired"}function LL(t){const e=t.animations||[],n=new Map,i=new Map;return e.flatMap((r,s)=>{const o=r.name||`Animation-${s}`,a=new Map,c=r.channels.flatMap(({sampler:l,target:u})=>{const f=FL(t,u),h=`${l}:${f??0}`;let d=a.get(h);if(!d){const m=r.samplers[l];if(!m)throw new Error(`Cannot find animation sampler ${l}`);const{input:g,interpolation:b="LINEAR",output:v}=m,y=HL(t.accessors[g],n),_=jL(t.accessors[v],i);d={input:y,interpolation:b,output:f!==void 0?DL(_,y.length,b,f):_},a.set(h,d)}const p=RL(t,u,d);return p?[p]:[]});return c.length?[{name:o,channels:c}]:[]})}function RL(t,e,n){if(e.path==="pointer")return PL(t,e,n);const i=Oy(e.path);if(!i)return null;const r=t.nodes[e.node??0];if(!r)throw new Error(`Cannot find animation target ${e.node}`);return{type:"node",sampler:n,targetNodeId:r.id,path:i}}function PL(t,e,n){const i=e.extensions?.KHR_animation_pointer?.pointer;if(typeof i!="string"||!i.startsWith("/"))return D.warn("KHR_animation_pointer channel is missing a valid JSON pointer and will be skipped")(),null;if(Ry(i)){if(/(isKinematic|enableCollision)$/.test(i)&&n.interpolation!=="STEP")throw new Error("Boolean physics channels require STEP interpolation");return{type:"property",pointer:i,sampler:n}}const r=GL(i);switch(r[0]){case"nodes":return OL(t,r,n,i);case"materials":return UL(t,r,n,i);case"cameras":return NL(t,r,n,i);case"extensions":if(r[1]==="KHR_lights_punctual")return BL(t,r,n,i);break}return En(i,`top-level target "${r[0]}" has no runtime animation mapping`),null}function NL(t,e,n,i){const r=Number(e[1]),s=t.cameras?.[r],o=e[2],a=e[3],c=["aspectRatio","yfov","znear","zfar"],l=["xmag","ymag","znear","zfar"];return e.length!==4||!Number.isInteger(r)||!s||o!=="perspective"&&o!=="orthographic"||s.type!==o||!(o==="perspective"?c:l).includes(a)?(En(i,"camera pointers must target a supported projection property"),null):{type:"camera",sampler:n,pointer:i,targetCameraIndex:r,projection:o,property:a}}function BL(t,e,n,i){const r=Number(e[3]),s=t.lights||t.extensions?.KHR_lights_punctual?.lights,o=e[4]==="spot",a=o?e[5]:e[4],c=!o&&a==="color"?e[5]:void 0,l=["color","intensity","range","innerConeAngle","outerConeAngle"],u=o||c!==void 0?6:5;return e[2]!=="lights"||e.length!==u||!Number.isInteger(r)||!Array.isArray(s)||!s[r]||!l.includes(a)||o&&a!=="innerConeAngle"&&a!=="outerConeAngle"||c!==void 0&&(!/^[0-2]$/.test(c)||a!=="color")?(En(i,"punctual-light pointers must target supported typed light properties"),null):{type:"light",sampler:n,pointer:i,targetLightIndex:r,property:a,...c===void 0?{}:{component:Number(c)}}}function OL(t,e,n,i){const r=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_visibility"&&e[4]==="visible",s=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_selectability"&&e[4]==="selectable",o=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_hoverability"&&e[4]==="hoverable",a=r||s||o;if(e.length!==3&&!a)return En(i,"node pointers must target transforms, morph weights, visibility, selectability, or hoverability"),null;const c=Number(e[1]),l=t.nodes[c];if(!Number.isInteger(c)||!l)return D.warn(`KHR_animation_pointer target ${i} references a missing node and will be skipped`)(),null;if(a&&n.interpolation!=="STEP")return En(i,"boolean node animation requires STEP interpolation"),null;const u=r?"visibility":s?"selectable":o?"hoverable":Oy(e[2]);return u?{type:"node",sampler:n,targetNodeId:l.id,path:u}:(En(i,`node property "${e[2]}" has no runtime animation mapping`),null)}function FL(t,e){let n;if(e.path==="weights")n=e.node;else if(e.path==="pointer"){const s=e.extensions?.KHR_animation_pointer?.pointer,o=typeof s=="string"?/^\/nodes\/(\d+)\/weights$/.exec(s):null;if(!o)return;n=Number(o[1])}else return;const i=t.nodes[n??0],r=typeof i?.mesh=="number"?t.meshes[i.mesh]:i?.mesh;return i?.weights?.length||r?.weights?.length||r?.primitives?.[0]?.targets?.length||1}function DL(t,e,n,i){const r=n==="CUBICSPLINE"?3:1,s=t.length/(Math.max(e,1)*r),o=i>1?i:Number.isInteger(s)&&s>1?s:i;if(o<=1)return t;const a=t.flat(),c=[];for(let l=0;l<a.length;l+=o)c.push(a.slice(l,l+o));return c}function UL(t,e,n,i){if(e.length<3)return En(i,"material pointers must include a material index and target property path"),null;const r=Number(e[1]),s=t.materials[r];if(!Number.isInteger(r)||!s)return D.warn(`KHR_animation_pointer target ${i} references a missing material and will be skipped`)(),null;const o=VL(s,e.slice(2));return"reason"in o?(En(i,o.reason),null):{sampler:n,pointer:i,targetMaterialIndex:r,...o}}function Oy(t){switch(t){case"translation":case"rotation":case"scale":case"weights":return t;default:return null}}function VL(t,e){const n=kL(t,e);if(!("reason"in n)||n.reason!=="not-a-texture-transform-target")return n;switch(e.join("/")){case"pbrMetallicRoughness/baseColorFactor":return t.pbrMetallicRoughness?{type:"material",property:"baseColorFactor"}:{reason:Se(e)};case"pbrMetallicRoughness/metallicFactor":return t.pbrMetallicRoughness?{type:"material",property:"metallicRoughnessValues",component:0}:{reason:Se(e)};case"pbrMetallicRoughness/roughnessFactor":return t.pbrMetallicRoughness?{type:"material",property:"metallicRoughnessValues",component:1}:{reason:Se(e)};case"normalTexture/scale":return t.normalTexture?{type:"material",property:"normalScale"}:{reason:Se(e)};case"occlusionTexture/strength":return t.occlusionTexture?{type:"material",property:"occlusionStrength"}:{reason:Se(e)};case"emissiveFactor":return{type:"material",property:"emissiveFactor"};case"alphaCutoff":return{type:"material",property:"alphaCutoff"};case"extensions/KHR_materials_specular/specularFactor":return t.extensions?.KHR_materials_specular?{type:"material",property:"specularIntensityFactor"}:{reason:Se(e)};case"extensions/KHR_materials_specular/specularColorFactor":return t.extensions?.KHR_materials_specular?{type:"material",property:"specularColorFactor"}:{reason:Se(e)};case"extensions/KHR_materials_ior/ior":return t.extensions?.KHR_materials_ior?{type:"material",property:"ior"}:{reason:Se(e)};case"extensions/EXT_materials_bump/bumpFactor":return t.extensions?.EXT_materials_bump?{type:"material",property:"bumpFactor"}:{reason:Se(e)};case"extensions/KHR_materials_diffuse_transmission/diffuseTransmissionFactor":return t.extensions?.KHR_materials_diffuse_transmission?{type:"material",property:"diffuseTransmissionFactor"}:{reason:Se(e)};case"extensions/KHR_materials_diffuse_transmission/diffuseTransmissionColorFactor":return t.extensions?.KHR_materials_diffuse_transmission?{type:"material",property:"diffuseTransmissionColorFactor"}:{reason:Se(e)};case"extensions/KHR_materials_scatter/scatterStrengthFactor":return t.extensions?.KHR_materials_scatter?{type:"material",property:"scatterStrengthFactor"}:{reason:Se(e)};case"extensions/KHR_materials_scatter/multiscatterColorFactor":case"extensions/KHR_materials_scatter/multiscatterColor":return t.extensions?.KHR_materials_scatter?{type:"material",property:"multiscatterColorFactor"}:{reason:Se(e)};case"extensions/KHR_materials_scatter/scatterAnisotropy":return t.extensions?.KHR_materials_scatter?{type:"material",property:"scatterAnisotropy"}:{reason:Se(e)};case"extensions/KHR_materials_volume_scatter/multiscatterColorFactor":case"extensions/KHR_materials_volume_scatter/multiscatterColor":return t.extensions?.KHR_materials_volume_scatter?{type:"material",property:"multiscatterColorFactor"}:{reason:Se(e)};case"extensions/KHR_materials_volume_scatter/scatterAnisotropy":return t.extensions?.KHR_materials_volume_scatter?{type:"material",property:"scatterAnisotropy"}:{reason:Se(e)};case"extensions/KHR_materials_dispersion/dispersion":return t.extensions?.KHR_materials_dispersion?{type:"material",property:"dispersion"}:{reason:Se(e)};case"extensions/KHR_materials_transmission/transmissionFactor":return t.extensions?.KHR_materials_transmission?{type:"material",property:"transmissionFactor"}:{reason:Se(e)};case"extensions/KHR_materials_volume/thicknessFactor":return t.extensions?.KHR_materials_volume?{type:"material",property:"thicknessFactor"}:{reason:Se(e)};case"extensions/KHR_materials_volume/attenuationDistance":return t.extensions?.KHR_materials_volume?{type:"material",property:"attenuationDistance"}:{reason:Se(e)};case"extensions/KHR_materials_volume/attenuationColor":return t.extensions?.KHR_materials_volume?{type:"material",property:"attenuationColor"}:{reason:Se(e)};case"extensions/KHR_materials_clearcoat/clearcoatFactor":return t.extensions?.KHR_materials_clearcoat?{type:"material",property:"clearcoatFactor"}:{reason:Se(e)};case"extensions/KHR_materials_clearcoat/clearcoatRoughnessFactor":return t.extensions?.KHR_materials_clearcoat?{type:"material",property:"clearcoatRoughnessFactor"}:{reason:Se(e)};case"extensions/KHR_materials_sheen/sheenColorFactor":return t.extensions?.KHR_materials_sheen?{type:"material",property:"sheenColorFactor"}:{reason:Se(e)};case"extensions/KHR_materials_sheen/sheenRoughnessFactor":return t.extensions?.KHR_materials_sheen?{type:"material",property:"sheenRoughnessFactor"}:{reason:Se(e)};case"extensions/KHR_materials_iridescence/iridescenceFactor":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceFactor"}:{reason:Se(e)};case"extensions/KHR_materials_iridescence/iridescenceIor":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceIor"}:{reason:Se(e)};case"extensions/KHR_materials_iridescence/iridescenceThicknessMinimum":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceThicknessRange",component:0}:{reason:Se(e)};case"extensions/KHR_materials_iridescence/iridescenceThicknessMaximum":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceThicknessRange",component:1}:{reason:Se(e)};case"extensions/KHR_materials_anisotropy/anisotropyStrength":return t.extensions?.KHR_materials_anisotropy?{type:"material",property:"anisotropyStrength"}:{reason:Se(e)};case"extensions/KHR_materials_anisotropy/anisotropyRotation":return t.extensions?.KHR_materials_anisotropy?{type:"material",property:"anisotropyRotation"}:{reason:Se(e)};case"extensions/KHR_materials_emissive_strength/emissiveStrength":return t.extensions?.KHR_materials_emissive_strength?{type:"material",property:"emissiveStrength"}:{reason:Se(e)};default:return{reason:Se(e)}}}function kL(t,e){const n=e.lastIndexOf("extensions");if(n<0||e[n+1]!=="KHR_texture_transform"||n<1)return{reason:"not-a-texture-transform-target"};const i=v3(e.slice(0,n));if(!i)return{reason:zL(e.slice(0,n))};const r=$L(t,i.pathSegments);if(!r)return{reason:`texture-transform target "${e.slice(0,n).join("/")}" does not exist on the referenced material`};const s=e[n+2];if(s==="texCoord")return{reason:"animated KHR_texture_transform.texCoord is unsupported because texCoord selection is structural, not a runtime float/vector update"};if(s!=="offset"&&s!=="rotation"&&s!=="scale")return{reason:`KHR_texture_transform property "${s}" is not animatable; supported properties are offset, rotation, and scale`};const o=e[n+3];if(e.length>n+4)return{reason:`KHR_texture_transform.${s} does not support nested property paths`};let a;if(o!==void 0){if(a=Number(o),s==="rotation")return{reason:"KHR_texture_transform.rotation does not support component indices"};if(!Number.isInteger(a)||a<0||a>1)return{reason:`KHR_texture_transform.${s} component index "${o}" is invalid; only 0 and 1 are supported`}}return{type:"textureTransform",textureSlot:i.slot,path:s,component:a,baseTransform:Ro(r)}}function $L(t,e){let n=t;for(const i of e)if(n=n?.[i],!n)return null;return n}function GL(t){return t.slice(1).split("/").map(e=>e.replace(/~1/g,"/").replace(/~0/g,"~"))}function Se(t){const e=Fy(t);if(e){const n=By(e);if(n?.supportLevel==="none")return`${e} is referenced by this pointer, but ${n.comment.charAt(0).toLowerCase()}${n.comment.slice(1)}`}return`no runtime target exists for material property "${t.join("/")}"`}function zL(t){const e=Fy(t);if(e){const n=By(e);if(n?.supportLevel==="none")return`${e} is referenced by this pointer, but ${n.comment.charAt(0).toLowerCase()}${n.comment.slice(1)}`}return`texture-transform target "${t.join("/")}" has no runtime texture-slot mapping`}function Fy(t){const e=t.indexOf("extensions"),n=t[e+1];return e>=0&&n?n:null}function En(t,e){D.warn(`KHR_animation_pointer target ${t} will be skipped because ${e}`)()}function HL(t,e){if(e.has(t))return e.get(t);const{value:n,components:i}=Dy(t);vr(i===1,"accessorToJsArray1D must have exactly 1 component");const r=Array.from(n);return e.set(t,r),r}function jL(t,e){if(e.has(t))return e.get(t);const{value:n,components:i}=Dy(t);vr(i>=1,"accessorToJsArray2D must have at least 1 component");const r=[];for(let s=0;s<n.length;s+=i)r.push(Array.from(n.slice(s,s+i)));return e.set(t,r),r}function Dy(t){if(t.value)return vr(!(t.value instanceof BigInt64Array)&&!(t.value instanceof BigUint64Array),"glTF animation accessors cannot use BigInt component arrays"),{value:t.value,components:t.components};const e=t.bufferView?.data;vr(e!==void 0),vr(t.componentType===5126);const n=t.type==="SCALAR"?1:Number(t.type.slice(3));return{value:new Float32Array(e.buffer,e.byteOffset+(t.byteOffset||0),t.count*n),components:n}}function vr(t,e){if(!t)throw new Error(e)}function WL(t,e,n){if(e.enabled===!1||!t.animations?.length)return yf([],[],e,n);const i=t.animations.map((a,c)=>{let l=0;for(const u of a.samplers||[])for(const f of t.accessors[u.input]?.value||[]){const h=Number(f);if(!Number.isFinite(h)||h<0)return{name:a.name||`Animation-${c}`,duration:NaN};l=Math.max(l,h)}return{name:a.name||`Animation-${c}`,duration:l}}),r=Math.max(0,...(t.skins||[]).map(a=>a.joints.length)),s=new Map;for(const a of t.nodes)a.mesh&&s.set(a.mesh.id,(s.get(a.mesh.id)||0)+1);const o=t.meshes.flatMap(a=>a.primitives.map(c=>({jointCount:c.attributes.JOINTS_0&&c.attributes.WEIGHTS_0?r:0,morphTargetCount:c.targets?.length||0,count:Math.max(1,s.get(a.id)||0)})));return yf(i,o,e,n)}function KL(t,e){const n=new Map,i=new Set;for(const s of t.nodes){if(s.extensions?.EXT_mesh_gpu_instancing||s.scale?.some(o=>o===0)||s.matrix&&new Q(s.matrix).determinant()===0)return!1;(s.camera||typeof s.light=="number"||s.extensions?.KHR_lights_punctual)&&i.add(s.id);for(const o of s.children||[]){const a=n.get(o.id)||[];a.push(s.id),n.set(o.id,a)}}for(const s of i)for(const o of n.get(s)||[])i.add(o);const r=new Map(t.nodes.map(s=>[s.id,s]));return!e.some(s=>s.channels.some(o=>o.type==="node"&&o.path!=="weights"&&o.path!=="visibility"&&(i.has(o.targetNodeId)||o.path==="scale"&&(o.sampler.interpolation==="CUBICSPLINE"||o.sampler.output.some(a=>a.some((c,l)=>Math.sign(c)!==Math.sign(r.get(o.targetNodeId)?.scale?.[l]??1)))))))}function qL(t,e){const n=new Set;for(const a of t.scenes)a.preorderTraversal(c=>{c instanceof Ee&&n.add(c)});const i=[...n].flatMap(a=>{const c=a.userData.gltfMesh;return c instanceof Ee?c.children.flatMap(l=>l instanceof nn&&l.gpuAnimation?[{node:a,resources:l.gpuAnimation,relativeToBindPose:!0}]:[]):[]}),{animator:r}=t,s=fx({scenes:t.scenes,clips:r.getAnimations().map(a=>a.sourceClip),skins:t.skins.bindings,layout:e,targets:i}),o=()=>s(r);o(),r.setUpdateHandler(o)}function XL(t,e){const i=(t.extensions?.KHR_materials_variants?.variants||[]).map((o,a)=>({name:o.name||`Variant-${a}`,index:a})),r=new Set,s=[];for(const o of e)o.preorderTraversal(a=>{if(!(a instanceof nn)||r.has(a))return;const c=a.userData.gltfMaterialVariants;c&&(r.add(a),s.push({modelNode:a,...c}))});return{variants:i,bindings:s}}function _d(t){const e=[];return t.gltf.nodes.forEach((n,i)=>{const r=n.extensions?.KHR_billboard;if(!r)return;const s=t.gltfNodeIndexToNodeMap.get(i);$(s);const o=r.rotationAxis||["X","Y","Z"];$(o==="y"?t.allowLegacyYAxis===!0:o.length===3&&new Set(o).size===3&&o.every(a=>["X","Y","Z"].includes(a))),e.push({node:s,definition:{...r,...r.viewDirection?{viewDirection:[...r.viewDirection]}:{},...r.up?{up:[...r.up]}:{},rotationAxis:r.rotationAxis==="y"?"y":"all"},matrixAuthored:!!n.matrix})}),{scenes:t.scenes,bindings:e}}class YL extends hT{nodeOwner=new class extends dt{}({owner:this});constructor(e){super();try{e(this,this.nodeOwner)}catch(n){try{this.destroy()}catch(i){throw new AggregateError([n,i],"glTF conversion and cleanup failed")}throw n}}onBeforeDestroy(){try{this.skins?.destroy()}finally{try{this.billboards?.destroy()}finally{this.destroyResourceIfOwned(this.nodeOwner)}}}}function ZL(t,e,n){return new YL((i,r)=>JL(i,r,t,e,n))}function JL(t,e,n,i,r){const s=QE(i);r?.strictExtensions&&TL(i,n);for(const M of i.nodes)if(M.boundingVolume&&!i.shapes?.[M.boundingVolume.shape])throw new Error("glTF boundingVolume refers to a missing shape");if(r?.billboards){const M=new Map;i.nodes.forEach((k,j)=>{k.extensions?.KHR_billboard&&M.set(j,new Ee)}),new ih(_d({gltf:i,scenes:[],gltfNodeIndexToNodeMap:M,allowLegacyYAxis:r.billboards.allowLegacyYAxis})).destroy()}const o=LL(i),a=r?.gpuAnimation?WL(i,r.gpuAnimation,n):null;a?.layout&&(!KL(i,o)||a.layout.clips.length!==o.length||new Set(o.map(M=>M.name)).size!==o.length)&&(a.layout=null,a.fallbackReason="unsupported-scene");const c=a?.layout,l=c?{...r,scenegraphGPUAnimation:{layout:c,jointCount:Math.max(0,...(i.skins||[]).map(M=>M.joints.length))}}:r,{scenes:u,materials:f,gltfMeshIdToNodeMap:h,gltfNodeIdToNodeMap:d,gltfNodeIndexToNodeMap:p,materialInstances:m}=nL(n,i,l,t,e);t.scenes=u,t.defaultSceneIndex=Math.max(0,i.scenes.indexOf(i.scene)),t.nodesByIndex=p,t.nodesById=d;const g=new Map;for(const[M,I]of p){const k=I.userData.gltfMesh;k instanceof Ee&&g.set(I,{group:k,primitiveIndexCounts:i.nodes[M].mesh?.primitives.map(j=>j.indices?.count||j.indices?.value?.length)})}if(t.meshesByNode=g,r?.compileNodeLODs){const M=new Map;for(const I of p.keys()){const k=vL(i,I);k&&M.set(I,k.map(({nodeIndex:j,screenCoverage:ge})=>({nodeIndex:j,screenCoverage:ge})))}t.lodLevelsByNodeIndex=M}const b=r?.billboards?new ih(_d({gltf:i,scenes:u,gltfNodeIndexToNodeMap:p,allowLegacyYAxis:r.billboards.allowLegacyYAxis})):null;t.billboards=b,u.forEach((M,I)=>{const k=s.get("scene",I);k&&(M.metadata.xmp=k);const j=i.scenes[I]?.extensions?.FB_geometry_metadata;j&&(M.metadata["fb:geometry"]=j)});const v=new Map;i.meshes.forEach((M,I)=>{const k=s.get("mesh",I);if(!k)return;v.set(M.id,k);const j=h.get(M.id);j&&(j.metadata.xmp=k)}),p.forEach((M,I)=>{const k=s.get("node",I);k&&(M.metadata.xmp=k);const j=i.nodes[I]?.boundingVolume;if(j){const z=i.shapes[j.shape];M.metadata.boundingVolume=structuredClone({volume:j,shape:z})}if(!v.size)return;const ge=i.nodes[I]?.mesh,Z=ge&&v.get(ge.id),oe=M.userData.gltfMesh;Z&&oe instanceof Ee&&(oe.metadata.xmp=Z)}),f.forEach((M,I)=>{const k=s.get("material",I);if(k){M.metadata.xmp=k;for(const j of m.get(I)||[])j.metadata.xmp=k}});const y=e3(i,p),_=new uT(y.declarations.map(M=>M.joint)),w=(i.lights||i.extensions?.KHR_lights_punctual?.lights||[]).map(M=>({...M,...Array.isArray(M.color)?{color:[...M.color]}:{},...M.spot?{spot:{...M.spot}}:{}})),T=(i.cameras||[]).map(M=>{const I={...M};return M.perspective&&(I.perspective={...M.perspective}),M.orthographic&&(I.orthographic={...M.orthographic}),I}),C=uL(i.nodes,d,w),L=new rT(C,r?.useByteColors??!0),P=L.lights,N=()=>L.update(),O=new gL({onVisibilityChange:N,onLightChange:N,properties:r?.properties??void 0,cameras:T,lightDefinitions:w,animations:o,gltfNodeIdToNodeMap:t.nodesById,materials:f,materialInstances:m,...c?{autoplay:"first",evaluateNodeTransforms:!1}:{}}),B=new iT(XL(i,u)),G=Ny(i,n),A=new tT(s3({device:n,gltf:i,scenes:u,gltfNodeIndexToNodeMap:p}));t.skins=A;for(const M of A.bindings)for(const I of M.models){if(!I.bounds||!M.joints.length)continue;const k=vo();for(let j=0;j<M.joints.length;j++)_o(k,I.bounds,M.jointMatrices.subarray(j*16,j*16+16));I.bounds=k}const E=u.map(M=>Uy(M.getBounds())),R=QL(E);O.setUpdateHandler(()=>{A.update(),C.length&&N()});const F=new Set;for(const M of u)M.preorderTraversal(I=>{I instanceof nn&&I.userData.morphTargets&&F.add(I)});Object.assign(t,{metadata:s,materials:f,billboards:b,variants:B,joints:_,jointIssues:y.issues,cameras:T,animator:O,animations:o,animationStats:{mode:c?"gpu":"cpu",...c?{sampleRate:c.sampleRate}:{},frameCount:c?.frameCount||0,clipCount:c?.clips.length||0,morphGroupCount:F.size,estimatedByteLength:a?.estimatedByteLength||0,...a?.fallbackReason?{fallbackReason:a.fallbackReason}:{}},lights:P,punctualLights:L,extensionSupport:G,sceneBounds:E,modelBounds:R,gltfMeshIdToNodeMap:h,gltfNodeIdToNodeMap:d,gltfNodeIndexToNodeMap:p,skins:A,gltf:i}),c&&qL(t,c)}function Uy(t){if(!t)return{bounds:null,center:[0,0,0],size:[0,0,0],radius:.5,recommendedOrbitDistance:1};const e=[[t[0][0],t[0][1],t[0][2]],[t[1][0],t[1][1],t[1][2]]],n=[e[1][0]-e[0][0],e[1][1]-e[0][1],e[1][2]-e[0][2]],i=[e[0][0]+n[0]*.5,e[0][1]+n[1]*.5,e[0][2]+n[2]*.5],r=Math.max(n[0],n[1],n[2])*.5,s=Math.max(.5*Math.hypot(n[0],n[1],n[2]),.001);return{bounds:e,center:i,size:n,radius:s,recommendedOrbitDistance:Math.max(Math.max(r,.001)/Math.tan(Math.PI/6)*1.15,s*1.1)}}function QL(t){let e=null;for(const n of t)if(n.bounds){if(!e){e=[[...n.bounds[0]],[...n.bounds[1]]];continue}for(let i=0;i<3;i++)e[0][i]=Math.min(e[0][i],n.bounds[0][i]),e[1][i]=Math.max(e[1][i],n.bounds[1][i])}return Uy(e)}const eR={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5124:Int32Array,5125:Uint32Array,5126:Float32Array,5130:Float64Array,5131:np(),5134:BigInt64Array,5135:BigUint64Array};function Vy(t,e){const n=eR[t.componentType];$(n);const i=t.count*t.components*n.BYTES_PER_ELEMENT;return $(i>=0&&i<=e.byteLength),{ArrayType:n,byteLength:i}}function tR(t,e,n){return new Uint8Array(t,e,n).slice().buffer}function xd(t,e,n=t.byteOffset||0,i=t.count){const{ArrayType:r}=Vy(t,e),o={MAT2:2,MAT3:3,MAT4:4}[t.type],a=o||1,c=t.components/a*t.bytesPerComponent,l=o?Math.ceil(c/4)*4:c,u=e.byteStride||a*l,f=i>0?(i-1)*u+(a-1)*l+c:0;$(n>=0&&n+f<=e.byteLength);const h=e.buffer,d=e.byteOffset||0;$(d>=0&&d+e.byteLength<=h.byteLength);const p=new Uint8Array(h.arrayBuffer,h.byteOffset+d+n,f),m=new Uint8Array(i*t.bytesPerElement);for(let g=0;g<i;g++)for(let b=0;b<a;b++){const v=g*u+b*l,y=g*t.bytesPerElement+b*c;m.set(p.subarray(v,v+c),y)}return new r(m.buffer)}const nR={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},iR={5120:1,5121:1,5122:2,5123:2,5124:4,5125:4,5126:4,5130:8,5131:2,5134:8,5135:8},Rt={TEXTURE_MAG_FILTER:10240,TEXTURE_MIN_FILTER:10241,TEXTURE_WRAP_S:10242,TEXTURE_WRAP_T:10243,REPEAT:10497,LINEAR:9729,NEAREST_MIPMAP_LINEAR:9986},Sd={magFilter:Rt.TEXTURE_MAG_FILTER,minFilter:Rt.TEXTURE_MIN_FILTER,wrapS:Rt.TEXTURE_WRAP_S,wrapT:Rt.TEXTURE_WRAP_T},rR={[Rt.TEXTURE_MAG_FILTER]:Rt.LINEAR,[Rt.TEXTURE_MIN_FILTER]:Rt.NEAREST_MIPMAP_LINEAR,[Rt.TEXTURE_WRAP_S]:Rt.REPEAT,[Rt.TEXTURE_WRAP_T]:Rt.REPEAT};function sR(){return{id:"default-sampler",parameters:rR}}function wd(t){return iR[t]}function Md(t){return nR[t]}class oR{json;buffers=[];images=[];postProcess(e){const{json:n,buffers:i=[],images:r=[]}=e;$(n);const s=Math.max(n.buffers?.length||0,i.length);return this.buffers=Array.from({length:s},(o,a)=>({...n.buffers?.[a]||{},...i[a]||{}})),this.images=r,this.json=this._resolveTree(e.json),this.json.buffers=this.buffers,this.json.gaussianSplatPrimitives=e.gaussianSplatPrimitives,this.json}_resolveTree(e){const n={...e,accessors:e.accessors??[],animations:e.animations??[],buffers:e.buffers??[],bufferViews:e.bufferViews??[],cameras:e.cameras??[],images:e.images??[],materials:e.materials??[],meshes:e.meshes??[],nodes:e.nodes??[],samplers:e.samplers??[],scenes:e.scenes??[],skins:e.skins??[],textures:e.textures??[],extensionsUsed:e.extensionsUsed??[],extensionsRequired:e.extensionsRequired??[]};return this.json=n,e.bufferViews&&(n.bufferViews=e.bufferViews.map((i,r)=>this._resolveBufferView(i,r))),e.cameras&&(n.cameras=e.cameras.map((i,r)=>this._resolveCamera(i,r))),e.images&&(n.images=e.images.map((i,r)=>this._resolveImage(i,r))),n.asset=this._resolveAsset(e.asset),e.samplers&&(n.samplers=e.samplers.map((i,r)=>this._resolveSampler(i,r))),e.textures&&(n.textures=e.textures.map((i,r)=>this._resolveTexture(i,r))),e.accessors&&(n.accessors=e.accessors.map((i,r)=>this._resolveAccessor(i,r))),e.materials&&(n.materials=e.materials.map((i,r)=>this._resolveMaterial(i,r))),e.meshes&&(n.meshes=e.meshes.map((i,r)=>this._resolveMesh(i,r))),e.nodes&&(n.nodes=e.nodes.map((i,r)=>this._resolveNode(i,r)),n.nodes=n.nodes.map(i=>this._resolveNodeChildren(i))),e.skins&&(n.skins=e.skins.map((i,r)=>this._resolveSkin(i,r)),e.nodes?.forEach((i,r)=>{i.skin!==void 0&&(n.nodes[r].skin=this.getSkin(i.skin))})),e.scenes&&(n.scenes=e.scenes.map((i,r)=>this._resolveScene(i,r))),typeof this.json.scene=="number"&&n.scenes&&(n.scene=n.scenes[this.json.scene]),n}getScene(e){return this._get(this.json.scenes,e)}getNode(e){return this._get(this.json.nodes,e)}getSkin(e){return this._get(this.json.skins,e)}getMesh(e){return this._get(this.json.meshes,e)}getMaterial(e){return this._get(this.json.materials,e)}getAccessor(e){const n=this._get(this.json.accessors,e);if(typeof e=="object"){const i=Md(n.type),r=wd(n.componentType);return{...n,components:i,bytesPerComponent:r,bytesPerElement:i*r}}return n}getCamera(e){return this._get(this.json.cameras,e)}getTexture(e){return this._get(this.json.textures,e)}getSampler(e){return this._get(this.json.samplers,e)}getImage(e){return this._get(this.json.images,e)}getBufferView(e){return this._get(this.json.bufferViews,e)}getBuffer(e){return this._get(this.json.buffers,e)}_get(e,n){if(typeof n=="object")return n;const i=e&&e[n];return $(i),i}_resolveAsset(e){return{...e,thumbnail:e.thumbnail!==void 0?this.getImage(e.thumbnail):void 0}}_resolveScene(e,n){return{...e,id:e.id||`scene-${n}`,nodes:(e.nodes||[]).map(i=>this.getNode(i))}}_resolveNode(e,n){const i={...e,id:e?.id||`node-${n}`};return e.mesh!==void 0&&(i.mesh=this.getMesh(e.mesh)),e.camera!==void 0&&(i.camera=this.getCamera(e.camera)),e.skin!==void 0&&(i.skin=this.getSkin(e.skin)),i}_resolveNodeChildren(e){return e.children&&(e.children=e.children.map(n=>this.getNode(n))),e}_resolveSkin(e,n){const i=typeof e.inverseBindMatrices=="number"?this.getAccessor(e.inverseBindMatrices):void 0;return{...e,id:e.id||`skin-${n}`,inverseBindMatrices:i}}_resolveMesh(e,n){const i={...e,id:e.id||`mesh-${n}`,primitives:[]};return e.primitives&&(i.primitives=e.primitives.map((r,s)=>{const o={...r,attributes:{},indices:void 0,material:void 0},a=r.attributes;for(const c in a)o.attributes[c]=this.getAccessor(a[c]);return r.indices!==void 0&&(o.indices=this.getAccessor(r.indices)),r.material!==void 0&&(o.material=this.getMaterial(r.material)),aR(o,i.id,s)})),i}_resolveMaterial(e,n){const i={...e,id:e.id||`material-${n}`};if(i.normalTexture&&(i.normalTexture={...i.normalTexture},i.normalTexture.texture=this.getTexture(i.normalTexture.index)),i.occlusionTexture&&(i.occlusionTexture={...i.occlusionTexture},i.occlusionTexture.texture=this.getTexture(i.occlusionTexture.index)),i.emissiveTexture&&(i.emissiveTexture={...i.emissiveTexture},i.emissiveTexture.texture=this.getTexture(i.emissiveTexture.index)),i.emissiveFactor||(i.emissiveFactor=[0,0,0]),i.pbrMetallicRoughness){i.pbrMetallicRoughness={...i.pbrMetallicRoughness};const r=i.pbrMetallicRoughness;r.baseColorTexture&&(r.baseColorTexture={...r.baseColorTexture},r.baseColorTexture.texture=this.getTexture(r.baseColorTexture.index)),r.metallicRoughnessTexture&&(r.metallicRoughnessTexture={...r.metallicRoughnessTexture},r.metallicRoughnessTexture.texture=this.getTexture(r.metallicRoughnessTexture.index))}return i}_resolveAccessor(e,n){const i=wd(e.componentType),r=Md(e.type),s=i*r,o={...e,id:e.id||`accessor-${n}`,bytesPerComponent:i,components:r,bytesPerElement:s,value:void 0,bufferView:void 0,sparse:void 0};if(e.bufferView!==void 0&&(o.bufferView=this.getBufferView(e.bufferView)),e.value)$(e.value.length===o.count*o.components),o.value=e.sparse?Uint8Array.prototype.slice.call(e.value):e.value;else if(o.bufferView)o.value=xd(o,o.bufferView);else{const{ArrayType:a}=Vy(o,{byteLength:o.count*o.bytesPerElement});o.value=new a(o.count*o.components)}return e.sparse&&this._applySparseAccessor(o,e.sparse),o}_applySparseAccessor(e,n){const i=cR(n.indices.componentType),r=this._getTypedArrayFromBufferView(i,this.getBufferView(n.indices.bufferView),n.indices.byteOffset||0,n.count),s=xd({...e,count:n.count},this.getBufferView(n.values.bufferView),n.values.byteOffset||0,n.count);for(let o=0;o<n.count;o++){const a=Number(r[o]);$(Number.isInteger(a)&&a>=0&&a<e.count);for(let c=0;c<e.components;c++){const l=a*e.components+c,u=o*e.components+c;Reflect.set(e.value,l,s[u])}}}_getTypedArrayFromBufferView(e,n,i,r){const s=r*e.BYTES_PER_ELEMENT;$(i>=0&&s>=0&&i+s<=n.byteLength);const o=n.buffer,a=o.byteOffset+(n.byteOffset||0)+i,c=tR(o.arrayBuffer,a,s);return new e(c)}_resolveTexture(e,n){return{...e,id:e.id||`texture-${n}`,sampler:typeof e.sampler=="number"?this.getSampler(e.sampler):sR(),source:typeof e.source=="number"?this.getImage(e.source):void 0}}_resolveSampler(e,n){const i={id:e.id||`sampler-${n}`,...e,parameters:{}};for(const r of Object.keys(Sd)){const s=e[r];s!==void 0&&(i.parameters[Sd[r]]=s)}return i}_resolveImage(e,n){return{...e,id:e.id||`image-${n}`,image:this.images[n]??null,bufferView:e.bufferView!==void 0?this.getBufferView(e.bufferView):void 0}}_resolveBufferView(e,n){const i=e.buffer,r=this.buffers[i];$(r),$(r.byteOffset>=0&&r.byteLength>=0&&r.byteOffset+r.byteLength<=r.arrayBuffer.byteLength);const s=e.byteOffset||0;$(s>=0&&e.byteLength>=0&&s+e.byteLength<=r.byteLength);const o=r.byteOffset+s;return{id:`bufferView-${n}`,...e,buffer:this.buffers[i],data:new Uint8Array(r.arrayBuffer,o,e.byteLength)}}_resolveCamera(e,n){return{...e,id:e.id||`camera-${n}`}}}function aR(t,e,n){if(t.mode!==2&&t.mode!==6)return t;const i=t.indices?.value,r=t.indices?.count??lR(t),s=uR(i,r),o=s<=65535?Uint16Array:Uint32Array,a=t.mode===2?hR(i,r,o):dR(i,r,o);return t.mode=t.mode===2?1:4,t.indices={id:`${e}-primitive-${n}-portable-indices`,components:1,bytesPerComponent:o.BYTES_PER_ELEMENT,bytesPerElement:o.BYTES_PER_ELEMENT,componentType:o===Uint16Array?5123:5125,normalized:!1,count:a.length,type:"SCALAR",min:a.length?[fR(a)]:void 0,max:a.length?[s]:void 0,value:a},t}function cR(t){switch(t){case 5121:return Uint8Array;case 5123:return Uint16Array;case 5125:return Uint32Array;default:throw new Error(`Invalid glTF sparse index component type ${t}`)}}function lR(t){const e=Object.values(t.attributes)[0];return $(e),e.count}function uR(t,e){if(!t)return Math.max(0,e-1);let n=0;for(let i=0;i<e;i++)n=Math.max(n,Number(t[i]));return n}function fR(t){let e=1/0;for(const n of t)e=Math.min(e,n);return e}function _r(t,e){return t?Number(t[e]):e}function hR(t,e,n){if(e<2)return new n(0);const i=new n(e*2);for(let r=0;r<e;r++)i[r*2]=_r(t,r),i[r*2+1]=_r(t,(r+1)%e);return i}function dR(t,e,n){const i=Math.max(0,e-2),r=new n(i*3);for(let s=0;s<i;s++)r[s*3]=_r(t,0),r[s*3+1]=_r(t,s+1),r[s*3+2]=_r(t,s+2);return r}function pR(t){return new oR().postProcess(t)}function mR(t){const e=[],n=[],i=[];for(const{positions:r,indices:s,color:o}of t.primitives){const a=Math.floor(r.length/3),c=s?.length??a;if(!c)continue;V(c%3===0,"Model triangle index or vertex count must be a multiple of 3");const l=Float32Array.from(r).subarray(0,a*3),u=[1/0,1/0,1/0],f=[-1/0,-1/0,-1/0];for(let m=0;m<l.length;m++){const g=m%3;u[g]=Math.min(u[g],l[m]),f[g]=Math.max(f[g],l[m])}const h=e.push({type:"VEC3",componentType:5126,count:a,value:l,min:u,max:f})-1,d=n.push({doubleSided:!0,pbrMetallicRoughness:{baseColorFactor:Et(o??"#b8c2d1"),metallicFactor:0}})-1,p={attributes:{POSITION:h},material:d};s&&(p.indices=e.push({type:"SCALAR",componentType:5125,count:c,value:Uint32Array.from(s)})-1),i.push(p)}return{buffers:[],json:{asset:{version:"2.0"},accessors:e,materials:n,meshes:[{primitives:i}],nodes:[{mesh:0}],scenes:[{nodes:[0]}],scene:0}}}function gR(t,e,n,[i,r]){const s=t.transform([e,n,-1,1]),o=t.transform([e,n,1,1]);let a=0,c=1;for(let l=0;l<3;l++){const u=s[l]/s[3],f=o[l]/o[3]-u;if(Math.abs(f)<1e-10){if(u<i[l]||u>r[l])return!1;continue}const h=(i[l]-u)/f,d=(r[l]-u)/f;if(a=Math.max(a,Math.min(h,d)),c=Math.min(c,Math.max(h,d)),a>c)return!1}return!0}async function yR(t,e,n,i){let r;if(typeof e=="string"){const T=lu().model;V(T,'Import "@antv/l7/loaders/model" before loading a model URL');const C=T.load;r=await C(e,T.GLTFLoader,{core:{fetch:{signal:i}}})}else r=mR(e);i?.throwIfAborted();const s=pR(r),{animation:o}=n;V(!o||s.animations.some(({name:T})=>T===o),`glTF animation not found: ${o}`);const{scenes:a,animator:c,destroy:l}=ZL(t,s,{modelOptions:{parameters:{...at,depthFormat:"depth24plus-stencil8"}}}),u=a[r.json.scene??0];o&&c.selectClip(o);const f=performance.now(),[h,d,p]=n.coordinates,[m,g]=ft([h,Math.max(-Jt,Math.min(Jt,d))]),[b,v,y]=n.rotation,_=new Q().rotateX(Math.PI/2).rotateZ(y).rotateY(v).rotateX(b).scale(n.scale),x=new Set;u.traverse(T=>{T instanceof nn&&(T.model.material&&x.add(T.model.material),T.model.shaderInputs.setProps({lighting:{useByteColors:!1,lights:[{type:"ambient",color:[1,1,1],intensity:.55},{type:"directional",color:[1,1,1],direction:[.45,-.65,-1],intensity:1}]}}))});for(const T of x){const C=T.shaderInputs.getUniformValues().pbrMaterial?.baseColorFactor??[1,1,1,1];T.setProps({pbrMaterial:{baseColorFactor:C.map((L,P)=>L*n.color[P])}})}const w=T=>{const C=T.unitsPerMeter,L=m-Math.round((m-T.centerWorld[0])/512)*512,P=new Q(T.viewProjectionMatrix);if(T.projection==="globe"){const[N,O,B]=Cn([h,d]),G=h*Math.PI/180,A=-Math.sin(G),E=Math.cos(G),R=1+p*C;P.translate([N*R,O*R,B*R]).multiplyRight([A,E,0,0,-B*E,B*A,N*E-O*A,0,N,O,B,0,0,0,0,1])}else{const N=T.projection==="cartesian"?[h,d,p*C]:[L,g,p*C];P.translate(N)}return P.scale(C),P};return{draw(T,C){o&&c.setTime(performance.now()-f);const L=w(C),P=L.clone().invert(),N=C.projection?P.transform([0,0,-1,1]):P.transform([0,0,1,0]),O=[N[0]/N[3],N[1]/N[3],N[2]/N[3]];u.traverse((B,{worldMatrix:G})=>{if(!(B instanceof nn))return;const A=G.clone().multiplyRight(B.matrix);B.model.shaderInputs.setProps({pbrProjection:{modelMatrix:A,modelViewProjectionMatrix:L.clone().multiplyRight(A),normalMatrix:A.clone().invert().transpose(),camera:O}}),B.draw(T)},{worldMatrix:_})},pick(T,C){const L=w(C),P=T[0]/C.width*2-1,N=1-T[1]/C.height*2;let O=!1;return u.traverse((B,{worldMatrix:G})=>{if(O||!(B instanceof nn))return;const A=B.getBounds();if(!A)return;const E=L.clone().multiplyRight(G).multiplyRight(B.matrix).invert();O=gR(E,P,N,A)},{worldMatrix:_}),O},destroy:l}}class bR{constructor(e){this.scene=null,this.invalidate=()=>{},this.id=je(e,"model-layer"),this.visible=We(e),this.pickable=Ut(e),this.onHover=e.onHover,this.onClick=e.onClick,this.input=e.data;const[n,i,r=0]=e.coordinates;V([n,i,r].every(Number.isFinite),"model.coordinates must contain finite longitude, latitude, and altitude");const s=e.scale??1,o=typeof s=="number"?[s,s,s]:[...s];V(o.every(Number.isFinite),"model.scale must contain only finite numbers");const[a,c,l,u]=Et(e.tint??"#ffffff");this.placement={coordinates:[n,i,r],scale:o,rotation:(e.rotation??[0,0,0]).map(f=>f*Math.PI/180),color:[a,c,l,u*Ze(e)],animation:typeof e.data=="string"?e.animation:void 0}}async build({device:e,invalidate:n},i){this.destroy(),this.invalidate=n,this.scene=await yR(e,this.input,this.placement,i)}draw(e,n){this.scene&&(this.scene.draw(e,n),this.placement.animation&&this.invalidate())}pick(e,n){return this.pickable&&this.placement.color[3]>0&&this.scene?.pick(e,n)?0:null}destroy(){this.scene?.destroy(),this.scene=null,this.invalidate=()=>{}}}function vR([t,e,n],i){const r=i.unitsPerMeter,s=i.viewProjectionMatrix;let o,a,c,l;if(i.projection==="globe"){l=Cn([t,e]);const f=t*Math.PI/180;a=[-Math.sin(f),Math.cos(f),0],c=[-l[2]*a[1],l[2]*a[0],l[0]*a[1]-l[1]*a[0]],o=l.map(h=>h*(1+n*r))}else if(a=[1,0,0],c=[0,1,0],l=[0,0,1],i.projection==="cartesian")o=[t,e,n*r];else{const[f,h]=ft([t,Math.max(-Jt,Math.min(Jt,e))]),d=i.wrapLongitude===!1?0:Math.round((f-i.centerWorld[0])/512)*512;o=[f-d,h,n*r]}const u=[];for(const f of[a,c,l])for(let h=0;h<4;h++)u.push(r*(s[h]*f[0]+s[h+4]*f[1]+s[h+8]*f[2]));for(let f=0;f<4;f++)u.push(s[f]*o[0]+s[f+4]*o[1]+s[f+8]*o[2]+s[f+12]);return u}const _R=`#version 300 es
in vec3 a_position;
in vec4 a_color;
uniform vec3 u_anchor;
uniform float u_point_size;
out vec4 v_color;
${Mt}
void main(void) {
  gl_Position = projectOffset(u_anchor.xy, a_position + vec3(0.0, 0.0, u_anchor.z));
  gl_PointSize = u_point_size * u_dpr;
  v_color = a_color;
}
`,xR=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  float distanceToCenter = length(gl_PointCoord - 0.5);
  if (distanceToCenter > 0.5) discard;
  float edge = 1.0 - smoothstep(0.38, 0.5, distanceToCenter);
  fragColor = vec4(v_color.rgb, v_color.a * edge);
}
`;class SR{constructor(e){this.resources=new Ye,this.chunks=[],this.id=je(e,"point-cloud-layer"),this.visible=We(e),this.pickable=Ut(e),this.onHover=e.onHover,this.onClick=e.onClick;const[n,i,r=0]=e.coordinates;V([n,i,r].every(Number.isFinite),"point-cloud.coordinates must contain finite longitude, latitude, and altitude"),this.anchor=[n,i,r],this.pointSize=e.pointDiameter??2,this.input=e.data,this.color=e.fill??"#61dafb",this.opacity=Ze(e),this.lod=e.lod??!1}async build({device:e},n){this.resources.destroy();const i=typeof this.input=="string"?await xI(this.input,n):this.input;n?.throwIfAborted();const r=SI(i,this.color,this.opacity);this.chunks.length=0;for(const[s,o]of bI(r,this.lod,this.pickable).entries()){if(o.counts[2]===0)continue;const a=this.resources.add(new Ge(e,{id:`${this.id}-${s}`,vs:_R,fs:xR,topology:"point-list",bufferLayout:[{name:"a_position",stepMode:"vertex",format:"float32x3"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:o.counts[2],attributes:{a_position:this.resources.add(e.createBuffer({data:o.positions})),a_color:this.resources.add(e.createBuffer({data:o.colors}))},parameters:{...at,depthWriteEnabled:!0,depthCompare:"less-equal"}}));this.chunks.push({model:a,center:o.center,counts:o.counts,drawnCount:0,picking:this.pickable?o:void 0})}}draw(e,n){const i={...gt(n),u_anchor:this.anchor,u_point_size:this.pointSize},r=n.metersPerUnit??1,s=u=>n.project(n.projection==="cartesian"?[this.anchor[0]+u[0]/r,this.anchor[1]+u[1]/r]:_I(this.anchor,u)),o=s([0,0,0]),a=s([100,0,0]),c=Math.hypot(a[0]-o[0],a[1]-o[1])/100,l=Math.hypot(n.width,n.height);for(const u of this.chunks){u.drawnCount=0;const f=s(u.center);if(f[0]<-64||f[0]>n.width+64||f[1]<-64||f[1]>n.height+64)continue;const h=Math.hypot(f[0]-n.width/2,f[1]-n.height/2)/l,d=u.model;d.props.uniforms=i,u.drawnCount=this.lod?vI(u.counts,c,h):u.counts[2],d.setVertexCount(u.drawnCount),d.draw(e)}}pick([e,n],i){if(!this.pickable)return null;const r=vR(this.anchor,i),s=(this.pointSize*i.dpr/2)**2;let o=1,a=null;for(const{picking:c,drawnCount:l}of this.chunks)if(c)for(let u=0;u<l;u++){if(c.colors[u*4+3]===0)continue;const f=c.positions[u*3],h=c.positions[u*3+1],d=c.positions[u*3+2],p=r[3]*f+r[7]*h+r[11]*d+r[15];if(p<=0)continue;const m=(r[2]*f+r[6]*h+r[10]*d+r[14])/p;if(m<-1||m>o)continue;const g=(r[0]*f+r[4]*h+r[8]*d+r[12])/p,b=(r[1]*f+r[5]*h+r[9]*d+r[13])/p;if(Math.abs(g)>1||Math.abs(b)>1)continue;const v=e-(g+1)*i.width/2,y=n-(1-b)*i.height/2;v*v+y*y<=s&&(o=m,a=c.indexes?.[u]??u)}return a}destroy(){this.resources.destroy(),this.chunks.length=0}}async function Td(t){switch(V(typeof t.id=="string"&&t.id.trim().length>0,"Layer config requires a non-empty id"),t.type){case"point":return new uy(await bt(t.data),t);case"line":return new Lo(await bt(t.data),t);case"arc":return new BI(await bt(t.data),t);case"polygon":return new Sy(await bt(t.data),t);case"heatmap":return new KI(await bt(t.data),t);case"wind":return new JI(await bt(t.data),t);case"grid":return new tE(await bt(t.data),t);case"hexagon":return new sE(await bt(t.data),t);case"cluster":return new uE(await bt(t.data),t);case"bitmap":return new fE(t);case"icon":return new mE(await bt(t.data),t);case"text":return new ME(await bt(t.data),t);case"mask":return new EE(await bt(t.data),t);case"raster-tile":return new LE(t);case"mvt":return new GE(t);case"cog":return new zE(t);case"trips":return new qE(await bt(t.data),t);case"column":return new ZE(await bt(t.data),t);case"terrain":return new JE(t);case"terrain-tile":return new $E(t);case"model":return new bR(t);case"point-cloud":return new SR(t)}V(!1,`Unsupported layer.type: ${String(t.type)}`)}class wR{constructor(e,n,i){this.layer=e,this.hoverStyle=n,this.selectionStyle=i}get hasHoverStyle(){return this.hoverStyle!==void 0}move(e){this.hoverStyle&&this.updateHighlights(e,this.selected)}leave(){this.updateHighlights(void 0,this.selected)}click(e){if(!this.selectionStyle)return;const n=e?.layer===this.layer?e.featureId:void 0;this.updateHighlights(this.hovered,n===this.selected?void 0:n)}restoreSelection(e){const n=e?.selected;n!==void 0&&this.selectionStyle&&e?.layer.hasStableFeatureId?.(n)&&this.layer.hasStableFeatureId?.(n)&&this.updateHighlights(void 0,n)}updateHighlights(e,n){const i=this.hovered,r=this.selected;if(e===i&&n===r)return;const{hoverStyle:s,selectionStyle:o}=this;this.hovered=e,this.selected=n;const a=new Map;for(const c of new Set([i,r,e,n])){if(c===void 0)continue;const l=c===r?o:c===i?s:void 0,u=c===n?o:c===e?s:void 0;l!==u&&a.set(c,u??null)}a.size&&this.layer.setFeatureHighlights?.(a)}}class MR{constructor(e){this.options=e,this.entries=[],this.buildController=null,this.queue=Promise.resolve(),this.destroyed=!1}waitForIdle(){return this.queue}add(e,n={}){return this.enqueue(async()=>{await this.options.ready(),V(!this.destroyed,"Cannot add a layer to a destroyed map");const i=e.id;V(!this.get(i),`Duplicate layer.id: ${i}`);const r=XC(e),s=r?e:await Td(e);this.destroyed&&(s.destroy(),V(!1,"Cannot add a layer to a destroyed map")),await this.build(s),this.destroyed&&(s.destroy(),V(!1,"Cannot add a layer to a destroyed map"));const o=r?void 0:{...e};(o?.type==="raster-tile"||o?.type==="mvt"||o?.type==="terrain-tile")&&this.options.context().viewport.projection==="cartesian"&&console.warn(`[l7] ${o.type} layer "${s.id}" requires a geographic view; Cartesian views are not supported`);const{zIndex:a,minVisibleZoom:c,maxVisibleZoom:l}={...o,...n};return this.entries.push({layer:s,config:o,display:{zIndex:a,minVisibleZoom:c,maxVisibleZoom:l},interaction:this.createInteraction(s,o)}),this.options.invalidate(),s})}get(e){return this.entries.find(({layer:n})=>n.id===e)?.layer}getInteraction(e){return this.entries.find(n=>n.layer===e)?.interaction}hasHoverStyles(){return this.entries.some(({interaction:e})=>e?.hasHoverStyle)}selectFeature(e){for(const{interaction:n}of this.entries)n?.click(e)}update(e,n){return this.enqueue(async()=>{await this.options.ready(),V(!this.destroyed,"Cannot update a layer on a destroyed map");const i=this.entries.find(({layer:p})=>p.id===e);V(i,`Layer not found: ${e}`);const{layer:r,config:s,display:o}=i,a=Object.keys(n);if(a.length&&a.every(p=>p==="zIndex"||p==="minVisibleZoom"||p==="maxVisibleZoom"))return i.display={...o,...n},this.options.invalidate(),r;V(s,"Remove and re-add class-based layers to update their configuration");const c={...s,...o,...n,id:s.id,type:s.type},l=await Td(c);this.destroyed&&(l.destroy(),V(!1,"Cannot update a layer on a destroyed map")),await this.build(l);const u=this.createInteraction(l,c);try{!this.destroyed&&this.entries.includes(i)&&this.options.beforeDestroy?.(r),V(!this.destroyed&&this.entries.includes(i),`Layer removed before update completed: ${e}`),u?.restoreSelection(i.interaction)}catch(p){throw l.destroy(),p}const{zIndex:f,minVisibleZoom:h,maxVisibleZoom:d}=c;return i.layer=l,i.config=c,i.display={zIndex:f,minVisibleZoom:h,maxVisibleZoom:d},i.interaction=u,r.destroy(),this.options.invalidate(),l})}remove(e){const n=this.entries.findIndex(({layer:r})=>r.id===e);if(n<0)return!1;const[{layer:i}]=this.entries.splice(n,1);return this.options.beforeDestroy?.(i),i.destroy(),this.options.invalidate(),!0}visible(e){return this.entries.filter(({layer:n,display:i})=>n.visible&&e>=(i.minVisibleZoom??-1/0)&&e<=(i.maxVisibleZoom??1/0)).sort((n,i)=>(n.display.zIndex??0)-(i.display.zIndex??0)).map(({layer:n})=>n)}destroy(){if(!this.destroyed){this.destroyed=!0,this.buildController?.abort(),this.buildController=null;for(const{layer:e}of this.entries)e.destroy();this.entries.length=0}}createInteraction(e,n){if(!e.pickable||!e.setFeatureHighlights||!n)return;const i="hover"in n?n.hover:void 0,r="selection"in n?n.selection:void 0;if(i||r)return new wR(e,i,r)}enqueue(e){const n=this.queue.then(e);return this.queue=n.then(()=>{},()=>{}),n}async build(e){const n=new AbortController;this.buildController=n;try{await e.build(this.options.context(),n.signal)}catch(i){throw e.destroy(),i}finally{this.buildController=null}}}class TR{constructor(e,n,i,r,s){this.container=e,this.canvas=n,this.provider=i,this.getViewport=r,this.options=s,this.events=new AbortController,this.frame=new Tl(()=>this.flush()),this.suspensions=new Set,this.pointers=new Map,this.gesture="idle",this.touchStart=[],this.touching=!1,this.moved=!1,this.lastTouchZoom=-1/0,this.onDown=a=>{if(this.ignores(a))return;const c=a.pointerType==="touch";if(c&&!this.touchEnabled||this.pointers.size&&(!c||!this.touching||this.pointers.size===2))return;const l=a.button===2||a.button===0&&a.ctrlKey;if(!(!c&&(l?this.options.dragRotate===!1:a.button!==0))){if(this.frame.renderNow(),this.pointers.size)this.gesture="touch",this.touchMode=void 0,this.moved=!0,this.tap=void 0;else if(this.moved=!1,this.touching=c,this.gesture=l?"rotate":this.options.dragPan===!1||c&&this.options.cooperativeGestures?"idle":"pan",!c&&this.gesture==="idle")return;this.pointers.set(a.pointerId,this.pixel(a)),this.gesture==="touch"&&(this.touchStart=[...this.pointers.values()]),(!c||!this.options.cooperativeGestures||this.pointers.size>1)&&this.container.setPointerCapture(a.pointerId)}},this.onMove=a=>{const c=this.pointers.get(a.pointerId);if(!c||this.gesture==="idle")return;const l=this.pixel(a);if(!this.moved&&Math.hypot(l[0]-c[0],l[1]-c[1])<3*this.dpr)return;this.moved=!0,this.pending&&this.pending.gesture!==this.gesture&&this.frame.renderNow();const u=this.pending?.from??[...this.pointers.values()];this.pointers.set(a.pointerId,l),this.pending={from:u,to:[...this.pointers.values()],gesture:this.gesture},this.frame.invalidate()},this.onCancel=a=>{this.finish(a)&&(this.tap=void 0)},this.onUp=a=>{const c=this.pointers.get(a.pointerId);if(!this.finish(a)||!this.touching||this.options.doubleClickZoom===!1)return;const l=this.pixel(a);if(this.moved||this.pointers.size||c&&Math.hypot(l[0]-c[0],l[1]-c[1])>10*this.dpr){this.tap=void 0;return}const u=performance.now();this.tap&&u-this.tap.time<300&&Math.hypot(l[0]-this.tap.pixel[0],l[1]-this.tap.pixel[1])<24*this.dpr?(this.tap=void 0,this.moved=!0,this.lastTouchZoom=u,this.zoomBy(1,l)):this.tap={pixel:l,time:u}},this.onClick=a=>{!this.moved||a.detail===0||this.ignores(a)||(this.moved=!1,a.preventDefault(),a.stopImmediatePropagation())},this.onContextMenu=a=>{this.ignores(a)||a.preventDefault()},this.onTouchMove=a=>{this.pointers.size===2&&(this.options.touchZoomRotate!==!1||this.options.touchPitch!==!1)&&!this.ignores(a)&&a.preventDefault()},this.onWheel=a=>{if(this.ignores(a)||this.options.cooperativeGestures&&!a.ctrlKey&&!a.metaKey)return;a.preventDefault();const c=a.deltaMode===1?16:a.deltaMode===2?this.container.clientHeight:1;this.zoomBy(-a.deltaY*c*.002,this.pixel(a))},this.onDoubleClick=a=>{this.ignores(a)||performance.now()-this.lastTouchZoom<300||(a.preventDefault(),this.zoomBy(a.shiftKey?-1:1,this.pixel(a)))},this.previousTouchAction=e.style.touchAction;const{signal:o}=this.events;this.touchEnabled=s.dragPan!==!1||s.touchZoomRotate!==!1||s.touchPitch!==!1||s.doubleClickZoom!==!1,this.touchEnabled&&(e.style.touchAction=s.cooperativeGestures?"pan-x pan-y":"none"),e.addEventListener("pointerdown",this.onDown,{signal:o}),e.addEventListener("pointermove",this.onMove,{signal:o}),e.addEventListener("pointerup",this.onUp,{signal:o}),e.addEventListener("pointercancel",this.onCancel,{signal:o}),e.addEventListener("lostpointercapture",this.onCancel,{signal:o}),e.addEventListener("click",this.onClick,{signal:o,capture:!0}),s.dragRotate!==!1&&e.addEventListener("contextmenu",this.onContextMenu,{signal:o}),s.scrollZoom!==!1&&e.addEventListener("wheel",this.onWheel,{signal:o,passive:!1}),s.doubleClickZoom!==!1&&e.addEventListener("dblclick",this.onDoubleClick,{signal:o}),s.cooperativeGestures&&this.touchEnabled&&e.addEventListener("touchmove",this.onTouchMove,{signal:o,passive:!1})}suspend(){const e=Symbol();return this.suspensions.add(e),this.resetGesture(),this.frame.renderNow(),()=>{this.suspensions.delete(e)}}destroy(){this.events.abort(),this.frame.destroy(),this.resetGesture(),this.suspensions.clear(),this.container.style.touchAction=this.previousTouchAction}resetGesture(){for(const e of this.pointers.keys())this.container.hasPointerCapture(e)&&this.container.releasePointerCapture(e);this.pointers.clear(),this.gesture="idle",this.touchStart=[],this.touchMode=void 0,this.touching=!1,this.moved=!1,this.pending=void 0,this.tap=void 0,this.lastTouchZoom=-1/0}get dpr(){return this.getViewport()?.dpr??1}ignores(e){return this.suspensions.size>0||e.defaultPrevented||pc(e.target,this.container)}pixel(e){return Bs(e,this.container,this.canvas)}finish(e){return this.pointers.delete(e.pointerId)?(this.pointers.size&&(this.gesture=this.options.dragPan===!1||this.options.cooperativeGestures?"idle":"pan"),!0):!1}zoomBy(e,n){this.frame.renderNow();const{zoom:i}=this.provider.getCameraState(),r=Math.max(-10,Math.min(24,i+e));r!==i&&this.changeCamera({zoom:r},n,n)}flush(){const e=this.pending;if(this.pending=void 0,!e)return;const{from:n,to:i,gesture:r}=e;if(r==="touch")this.moveTouch(n,i);else if(r==="pan")this.changeCamera({},n[0],i[0]);else if(r==="rotate"){const{bearing:s,pitch:o}=this.provider.getCameraState();this.changeCamera({bearing:s+(i[0][0]-n[0][0])*.35/this.dpr,pitch:o-(i[0][1]-n[0][1])*.35/this.dpr})}}moveTouch(e,[n,i]){const[r,s]=this.touchMode?e:this.touchStart;if(!this.touchMode){const y=Math.hypot(n[0]-r[0],n[1]-r[1]),_=Math.hypot(i[0]-s[0],i[1]-s[1]);if(Math.max(y,_)<5*this.dpr||Math.min(y,_)<2*this.dpr&&Math.max(y,_)<16*this.dpr)return}const{zoom:o,bearing:a,pitch:c}=this.provider.getCameraState(),l=Math.hypot(s[0]-r[0],s[1]-r[1]),u=Math.hypot(i[0]-n[0],i[1]-n[1]),f=Math.atan2(s[1]-r[1],s[0]-r[0]),d=Math.atan2(i[1]-n[1],i[0]-n[0])-f,p=Math.atan2(Math.sin(d),Math.cos(d)),m=n[1]-r[1],g=i[1]-s[1],b=Math.min(Math.abs(m),Math.abs(g)),v=m*g>0&&b>Math.max(Math.abs(n[0]-r[0]),Math.abs(i[0]-s[0]),Math.abs(u-l),Math.abs(p)*l);this.touchMode||(v&&this.options.touchPitch!==!1?this.touchMode="pitch":this.options.touchZoomRotate!==!1&&(this.touchMode="zoom")),this.touchMode==="pitch"?this.changeCamera({pitch:c-(m+g)*.2/this.dpr}):this.touchMode==="zoom"&&l>0&&u>0&&this.changeCamera({zoom:Math.max(-10,Math.min(24,o+Math.log2(u/l))),bearing:a-p*180/Math.PI},[(r[0]+s[0])/2,(r[1]+s[1])/2],[(n[0]+i[0])/2,(n[1]+i[1])/2])}changeCamera(e,n,i){const r=this.provider.getCameraState(),s={...r,...e};s.pitch=Math.max(0,Math.min(85,s.pitch));const o=this.getViewport();if(o&&n&&i){const a=Object.keys(e).length?this.provider.createViewport(o.width,o.height,o.dpr,s):o;Object.assign(s,OT(o,a,n,i,s))}(s.longitude!==r.longitude||s.latitude!==r.latitude||s.zoom!==r.zoom||s.pitch!==r.pitch||s.bearing!==r.bearing)&&this.provider.setCameraState(s)}}let AR=class{constructor(e){this.detach=[],this.components=new globalThis.Map,this.provider=null,this.ownsProvider=!0,this.basemapInstance=null,this.renderer=null,this.viewport=null,this.globeSurface=null,this.resizeObserver=null,this.viewListeners=new Set,this.viewKey="",this.hovered=null,this.hoverRefreshQueued=!1,this.destroyed=!1,this.dpr=1,this.onCameraChange=()=>{!this.renderer||!this.provider||this.scheduler.renderNow()},this.render=()=>{const o=this.renderer,a=this.provider;if(!o||!a)return;const[c,l]=this.canvasSize();o.device.getCanvasContext().setDrawingBufferSize(c,l);const u=a.createViewport?a.createViewport(c,l,this.dpr):new sn(a.getCameraState(),c,l,this.dpr);this.viewport=u;const f=this.layerManager.visible(u.zoom);qT(f,u);for(const h of this.components.values())h.refresh(u);o.render(h=>{u instanceof Ft&&(this.globeSurface??=new mT(o.device),this.globeSurface.draw(h,u));const d=f.filter(p=>p.maskTargets&&p.drawMask);for(const p of f){if(p.maskTargets&&p.drawMask){p.draw(h,u);continue}const m=d.find(g=>g.maskTargets?.includes(p.id));if(!m){p.draw(h,u);continue}h.setParameters({stencilReference:1}),m.drawMask(h,u),h.setParameters({stencilReference:m.maskMode==="outside"?0:1}),p.draw(h,u),h.setParameters({stencilReference:0}),m.drawMask(h,u)}}),this.hovered&&!f.includes(this.hovered.layer)&&this.clearHover(),this.lastPointer&&(this.tooltipCallback||this.layerManager.hasHoverStyles()||f.some(h=>h.onHover))&&this.scheduleHoverRefresh(),this.notifyViewChange()},this.beforeLayerDestroy=o=>{this.hovered?.layer===o&&this.clearHover()},this.mapInput=e.map,this.tooltipCallback=e.tooltip;const n=e.map;let i;Da(n)?(i=Hy(n),V(i instanceof HTMLElement,"Basemap container is unavailable")):i=XT(e.container),this.container=i,getComputedStyle(i).position==="static"&&(i.style.position="relative");const r=document.createElement("canvas");r.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;",this.canvas=r,this.scheduler=new Tl(this.render),this.layerManager=new MR({ready:()=>this.readyPromise,context:()=>this.layerContext(),invalidate:this.scheduler.invalidate,beforeDestroy:this.beforeLayerDestroy}),this.attachEvents(e.onClick,e.onPointerMove),window.addEventListener("resize",this.scheduler.invalidate),this.detach.push(()=>window.removeEventListener("resize",this.scheduler.invalidate));const s=this.init();s.catch(o=>console.error("[l7] Map init failed:",o)),this.readyPromise=s}get ready(){return this.readyPromise}get instance(){return this.basemapInstance}getContainer(){return this.container}async exportImage(){await this.layerManager.waitForIdle(),await this.readyPromise,V(this.provider,"Cannot export an image from a destroyed map");const e=this.provider.getCanvas?.();V(!this.basemapInstance||e?.width&&e.height,"Cannot export an image without the basemap canvas"),this.scheduler.renderNow();const n=document.createElement("canvas");n.width=this.canvas.width,n.height=this.canvas.height;const i=n.getContext("2d");return V(i,"Could not create a 2D context for image export"),e&&i.drawImage(e,0,0,n.width,n.height),i.drawImage(this.canvas,0,0),new Promise((r,s)=>{n.toBlob(o=>{o?r(o):s(new Error("[l7] Could not encode the PNG image"))},"image/png")})}canSetCamera(){return!!this.provider?.setCameraState}async addComponent(e){await this.readyPromise,V(!this.destroyed,"Cannot add a component to a destroyed map");const{type:n}=e;V(n==="control"||n==="popup"||n==="scale",`Unsupported component type: ${n}`),V(!this.components.has(e.id),`Duplicate component.id: ${e.id}`),this.controlOverlay??=bh(this.container);const i=e.type==="control"?new zT(this,this.controlOverlay,e,this.initialCamera):e.type==="popup"?new vh(this,this.controlOverlay,e):new HT(this.controlOverlay,e,this.viewport);return this.components.set(i.id,i),i}getComponent(e){return this.components.get(e)}async updateComponent(e,n){await this.readyPromise;const i=this.components.get(e);return V(i,`Component not found: ${e}`),i.update(n),i}removeComponent(e){const n=this.components.get(e);return n?(this.components.delete(e),n.destroy(),!0):!1}getCamera(){return V(this.provider,"Camera is not ready; await map.ready"),this.provider.getCameraState()}getProjection(){return V(this.viewport,"Viewport is not ready; await map.ready"),this.viewport.projection??"mercator"}setProjection(e){V(this.provider,"Viewport is not ready; await map.ready"),V(this.provider instanceof pr,"setProjection requires a built-in geographic view"),this.provider.setProjection(e)}flyTo(e){return V(this.provider instanceof pr,"flyTo requires a ready built-in geographic view"),this.provider.flyTo(e,()=>{const{width:n,height:i,dpr:r}=this.viewport;return[n,i,r]})}subscribeView(e){const n=r=>e(r);this.viewListeners.add(n);const i=()=>{this.viewListeners.delete(n),this.viewListeners.size===0&&(this.viewKey="")};try{this.notifyViewChange(n)}catch(r){throw i(),r}return i}suspendGestures(){return this.navigation?.suspend()??(()=>{})}setCamera(e){const n=this.provider;V(n,"Camera is not ready; await map.ready"),V(n.setCameraState,"Camera provider does not support camera updates");const i=this.viewport;n.setCameraState(e),i===this.viewport&&this.onCameraChange()}getCenter(){const{longitude:e,latitude:n}=this.getCamera();return[e,n]}setCenter([e,n]){this.setCamera({longitude:e,latitude:n})}getZoom(){return this.getCamera().zoom}setZoom(e){this.setCamera({zoom:e})}getBearing(){return this.getCamera().bearing}setBearing(e){this.setCamera({bearing:e})}getPitch(){return this.getCamera().pitch}setPitch(e){this.setCamera({pitch:e})}fitBounds(e,{padding:n=0}={}){V(this.viewport,"Viewport is not ready; await map.ready"),this.setCamera(FT(e,this.viewport,n))}project(e){const n=this.viewport;if(!n||(n.projectDepth?.(e)??0)>1)return null;const[i,r]=n.project(e);return[i/n.dpr,r/n.dpr]}unproject([e,n]){const i=this.viewport;return i?this.coordinateAt([e*i.dpr,n*i.dpr]):null}coordinateAt(e){const n=this.viewport?.unproject(e);return n&&n.every(Number.isFinite)?n:null}canvasSize(){return this.dpr=window.devicePixelRatio||1,[Math.max(1,Math.round(this.canvas.clientWidth*this.dpr)),Math.max(1,Math.round(this.canvas.clientHeight*this.dpr))]}async init(){const e=await VT(this.container,this.mapInput);if(this.destroyed){e.ownsProvider&&e.provider.destroy?.();return}this.container.appendChild(this.canvas),[this.canvas.width,this.canvas.height]=this.canvasSize();const n=await wl.create(this.canvas,e.backgroundColor);if(this.destroyed){n.device.destroy(),e.ownsProvider&&e.provider.destroy?.();return}this.provider=e.provider,this.initialCamera={...e.provider.getCameraState()},this.ownsProvider=e.ownsProvider,this.basemapInstance=e.instance,this.renderer=n,this.provider.onCameraChange(this.onCameraChange),this.scheduler.renderNow(),e.provider instanceof pr&&e.navigation&&e.navigation.interactive!==!1&&(this.navigation=new TR(this.container,this.canvas,e.provider,()=>this.viewport,e.navigation)),this.resizeObserver=new ResizeObserver(()=>this.scheduler.renderNow()),this.resizeObserver.observe(this.canvas);let i=window.matchMedia(`(resolution: ${this.dpr}dppx)`);const r=()=>{i=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),i.addEventListener("change",r,{once:!0}),this.scheduler.invalidate()};i.addEventListener("change",r,{once:!0}),this.detach.push(()=>i.removeEventListener("change",r))}notifyViewChange(e){if(this.viewListeners.size===0)return;const n=this.viewport;V(n&&this.provider,"Viewport is not ready; await map.ready");const i=this.provider.getCameraState(),{longitude:r,latitude:s,zoom:o,bearing:a,pitch:c}=i,{width:l,height:u,dpr:f,projection:h="mercator"}=n,d=n instanceof Ft?n:void 0,p=[l,u,f,h,r,s,o,a,c,d?.mercatorWeight,d?.mercator?.zoom,...n.viewProjectionMatrix].join(",");if(!e&&p===this.viewKey)return;this.viewKey=p;const m=Object.freeze({camera:Object.freeze({...i}),projection:h,width:l/f,height:u/f,dpr:f});if(e){e(m);return}for(const g of[...this.viewListeners]){if(this.viewKey!==p)break;this.viewListeners.has(g)&&g(m)}}addLayer(e,n={}){return this.layerManager.add(e,n)}getLayer(e){return this.layerManager.get(e)}updateLayer(e,n){return this.layerManager.update(e,n)}setData(e,n){return this.updateLayer(e,{data:n})}setFeatureStates(e,n){const i=this.getLayer(e);V(i?.setFeatureStates,`Layer not found or does not support feature state: ${e}`),i.setFeatureStates(n);const r=this.hovered;r?.layer===i&&r.featureId!==void 0&&n.get(r.featureId)?.visible===!1&&this.clearHover()}removeLayer(e){return this.layerManager.remove(e)}pick(e){if(!this.viewport)return null;const n=this.layerManager.visible(this.viewport.zoom),i=n.filter(c=>c.maskTargets&&c.containsMaskPoint);let r;for(let c=n.length-1;c>=0;c--){const l=n[c];if(!l.pickable)continue;const u=i.find(d=>d.maskTargets?.includes(l.id));if(u){const d=u.containsMaskPoint(e,this.viewport);if(u.maskMode==="outside"&&d||u.maskMode!=="outside"&&!d)continue}const f=l.pickDepth?.(e,this.viewport);if(f!==void 0){f&&(!r||f.depth<r.depth)&&(r={layer:l,...f});continue}if(r)continue;const h=l.pick(e,this.viewport);if(h!==null){r={layer:l,featureIndex:h,depth:1/0};break}}if(!r)return null;const{layer:s,featureIndex:o}=r,a=s.getFeatureId?.(o)??s.data?.featureIds?.[o];return{layer:s,featureIndex:o,...a!==void 0&&{featureId:a},x:e[0],y:e[1],pixel:[e[0]/this.viewport.dpr,e[1]/this.viewport.dpr],coordinate:this.coordinateAt(e),properties:s.getFeatureProperties?s.getFeatureProperties(o):s.data?Wr(s.data,o):null}}destroy(){if(!this.destroyed){this.destroyed=!0;for(const e of this.components.values())e.destroy();this.components.clear(),this.tooltip?.destroy(),this.tooltip=void 0,this.controlOverlay?.remove(),this.controlOverlay=void 0,this.scheduler.destroy(),this.navigation?.destroy(),this.navigation=void 0,this.viewListeners.clear(),this.viewKey="",this.resizeObserver?.disconnect();for(const e of this.detach)e();this.detach.length=0,this.provider?.offCameraChange(this.onCameraChange),this.ownsProvider&&this.provider?.destroy?.(),this.provider=null,this.viewport=null,this.hovered=null,this.lastPointer=void 0,this.layerManager.destroy(),this.globeSurface?.destroy(),this.renderer?.device.destroy(),this.canvas.remove()}}layerContext(){return V(this.renderer&&this.viewport,"Layer runtime is not ready"),{device:this.renderer.device,viewport:this.viewport,invalidate:this.scheduler.invalidate}}clearHover(){this.updateHover(null)}scheduleHoverRefresh(){this.hoverRefreshQueued||(this.hoverRefreshQueued=!0,queueMicrotask(()=>{if(this.hoverRefreshQueued=!1,!this.lastPointer)return;const e=Bs(this.lastPointer,this.container,this.canvas),[n,i]=e;this.updateHover(n>=0&&i>=0&&n<this.canvas.width&&i<this.canvas.height?this.pick(e):null)}))}updateHover(e){const n=this.hovered,i=e?.layer!==n?.layer||(e?.featureId!==void 0?e.featureId!==n?.featureId:n?.featureId!==void 0||e?.featureIndex!==n?.featureIndex);this.hovered=e,n&&n.layer!==e?.layer&&this.layerManager.getInteraction(n.layer)?.leave(),e&&this.layerManager.getInteraction(e.layer)?.move(e.featureId),this.updateTooltip(e),i&&(n?.layer.onHover?.(null),e?.layer.onHover?.(e))}updateTooltip(e){if(!this.tooltipCallback)return;const n=e?.coordinate,i=e&&n?this.tooltipCallback(e):void 0;if(this.destroyed||this.hovered!==e)return;const r=this.tooltip;!n||i==null||i===""?r?.options.visible&&r.update({visible:!1}):r?!r.options.visible||i!==r.options.content||n.some((s,o)=>s!==r.options.coordinates[o])?r.update({coordinates:n,content:i,visible:!0}):r.refresh():(this.controlOverlay??=bh(this.container),this.tooltip=new vh(this,this.controlOverlay,{id:"map-tooltip",type:"popup",coordinates:n,content:i,visible:!0,closeButton:!1,interactive:!1,offsetY:-10}))}attachEvents(e,n){const i=(a,c,l)=>{const u=this.viewport?.dpr??this.dpr;return{pixel:l?.pixel??[c[0]/u,c[1]/u],coordinate:l?l.coordinate:this.coordinateAt(c),pickInfo:l,originalEvent:a}},r=a=>{if(pc(a.target,this.container)){this.lastPointer=void 0,this.clearHover();return}this.lastPointer=a;const c=Bs(a,this.container,this.canvas),l=this.pick(c);this.updateHover(l),n?.(i(a,c,l))},s=a=>{if(pc(a.target,this.container))return;const c=Bs(a,this.container,this.canvas),l=this.pick(c);this.layerManager.selectFeature(l),l&&l.layer.onClick?.(l),e?.(i(a,c,l))},o=()=>{this.lastPointer=void 0,this.clearHover()};this.container.addEventListener("mousemove",r),this.container.addEventListener("click",s),this.container.addEventListener("mouseleave",o),this.detach.push(()=>this.container.removeEventListener("mousemove",r)),this.detach.push(()=>this.container.removeEventListener("click",s)),this.detach.push(()=>this.container.removeEventListener("mouseleave",o))}};const CR={type:"FeatureCollection",features:ky.map(([t,e])=>({geometry:{type:"LineString",coordinates:[Fa[t],Fa[e]]}}))},IR={type:"FeatureCollection",features:Fa.map(t=>({geometry:{type:"Point",coordinates:t}}))};function Ad(t){const{clientWidth:e,clientHeight:n}=t,i=Math.min(Math.max(e*.95,620),n*2.1);return Math.log2(i/512)}async function ER(t){const e=new AR({container:t,map:{type:"none",center:[5,22],zoom:Ad(t),wrapLongitude:!1}});try{await e.addLayer({id:"hero-land",type:"polygon",data:"/world-land.geojson",fill:"#28292a"}),await e.addLayer({id:"hero-routes",type:"arc",data:CR,stroke:"#86cabb",strokeWidth:1.1,opacity:.63}),await e.addLayer({id:"hero-cities",type:"point",data:IR,fill:"#c1f2e4",radius:2.7}),await e.addComponent({id:"hero-control",type:"control",position:"bottom-right",offsetX:-20,offsetY:-20,buttons:["zoom-in","zoom-out","reset-view"]}),await e.addComponent({id:"hero-scale",type:"scale",position:"bottom-left",offsetX:20,offsetY:-20})}catch(r){throw e.destroy(),r}const n=r=>r.stopImmediatePropagation();t.addEventListener("wheel",n,{capture:!0,passive:!0}),t.style.touchAction="pan-y pinch-zoom";const i=new ResizeObserver(()=>e.setZoom(Ad(t)));i.observe(t),window.addEventListener("pagehide",r=>{r.persisted||(t.removeEventListener("wheel",n,!0),i.disconnect(),e.destroy())})}const HR=Object.freeze(Object.defineProperty({__proto__:null,mountHeroMap:ER},Symbol.toStringTag,{value:"Module"}));export{H as B,ot as D,kt as R,Xc as S,ue as T,Av as a,BR as b,tp as c,FR as d,DR as e,OR as f,$ as g,Mi as h,fo as i,Li as j,L_ as k,D as l,ip as m,NR as n,__ as o,UR as p,S1 as q,U1 as r,VR as s,tn as t,ho as u,wi as v,$s as w,GR as x,$R as y,HR as z};
