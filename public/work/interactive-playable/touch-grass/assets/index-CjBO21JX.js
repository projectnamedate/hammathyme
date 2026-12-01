var e=Object.defineProperty,t=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,ee=1026,te=1027,D=1028,ne=1029,re=1030,ie=1031,O=1033,ae=33776,oe=33777,k=33778,se=33779,ce=35840,le=35841,ue=35842,de=35843,fe=36196,pe=37492,me=37496,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,A=37814,xe=37815,Se=37816,Ce=37817,j=37818,we=37819,M=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,Fe=2302,Ie=2400,Le=2401,Re=2402,ze=3200,Be=3201,Ve=`srgb`,He=`srgb-linear`,Ue=`linear`,We=`srgb`,Ge=7680,Ke=35044,qe=35048,Je=2e3,Ye=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Xe=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ze=Math.PI/180,Qe=180/Math.PI;function $e(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Xe[e&255]+Xe[e>>8&255]+Xe[e>>16&255]+Xe[e>>24&255]+`-`+Xe[t&255]+Xe[t>>8&255]+`-`+Xe[t>>16&15|64]+Xe[t>>24&255]+`-`+Xe[n&63|128]+Xe[n>>8&255]+`-`+Xe[n>>16&255]+Xe[n>>24&255]+Xe[r&255]+Xe[r>>8&255]+Xe[r>>16&255]+Xe[r>>24&255]).toLowerCase()}function N(e,t,n){return Math.max(t,Math.min(n,e))}function et(e,t){return(e%t+t)%t}function tt(e,t,n){return(1-n)*e+n*t}function nt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function rt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var P=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(N(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ot.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ot.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return at.copy(this).projectOnVector(e),this.sub(at)}reflect(e){return this.sub(at.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},at=new F,ot=new it,I=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(st.makeScale(e,t)),this}rotate(e){return this.premultiply(st.makeRotation(-e)),this}translate(e,t){return this.premultiply(st.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},st=new I;function ct(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function lt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ut(){let e=lt(`canvas`);return e.style.display=`block`,e}var dt={};function ft(e){e in dt||(dt[e]=!0,console.warn(e))}function pt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var mt=new I().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ht=new I().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gt(){let e={enabled:!0,workingColorSpace:He,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vt(e.r),e.g=vt(e.g),e.b=vt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yt(e.r),e.g=yt(e.g),e.b=yt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ue:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return ft(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return ft(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[He]:{primaries:t,whitePoint:r,transfer:Ue,toXYZ:mt,fromXYZ:ht,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:r,transfer:We,toXYZ:mt,fromXYZ:ht,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),e}var _t=gt();function vt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bt,xt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bt===void 0&&(bt=lt(`canvas`)),bt.width=e.width,bt.height=e.height;let t=bt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=lt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vt(t[e]/255)*255):t[e]=vt(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},St=0,Ct=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:St++}),this.uuid=$e(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wt(r[t].image)):e.push(wt(r[t]))}else e=wt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var Tt=0,Et=new F,Dt=class e extends Ye{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tt++}),this.uuid=$e(),this.name=``,this.source=new Ct(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new I,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Et).x}get height(){return this.source.getSize(Et).y}get depth(){return this.source.getSize(Et).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null,Dt.DEFAULT_MAPPING=300,Dt.DEFAULT_ANISOTROPY=1;var Ot=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this.w=N(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this.w=N(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kt=class extends Ye{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r=new Dt({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ct(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},At=class extends kt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jt=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Mt=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ft.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ft.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ft.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ft):Ft.fromBufferAttribute(r,t),Ft.applyMatrix4(e.matrixWorld),this.expandByPoint(Ft);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),It.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),It.copy(e.boundingBox)),It.applyMatrix4(e.matrixWorld),this.union(It)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ft),Ft.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ut),Wt.subVectors(this.max,Ut),Lt.subVectors(e.a,Ut),Rt.subVectors(e.b,Ut),zt.subVectors(e.c,Ut),Bt.subVectors(Rt,Lt),Vt.subVectors(zt,Rt),Ht.subVectors(Lt,zt);let t=[0,-Bt.z,Bt.y,0,-Vt.z,Vt.y,0,-Ht.z,Ht.y,Bt.z,0,-Bt.x,Vt.z,0,-Vt.x,Ht.z,0,-Ht.x,-Bt.y,Bt.x,0,-Vt.y,Vt.x,0,-Ht.y,Ht.x,0];return!qt(t,Lt,Rt,zt,Wt)||(t=[1,0,0,0,1,0,0,0,1],!qt(t,Lt,Rt,zt,Wt))?!1:(Gt.crossVectors(Bt,Vt),t=[Gt.x,Gt.y,Gt.z],qt(t,Lt,Rt,zt,Wt))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ft).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ft).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Pt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pt=[new F,new F,new F,new F,new F,new F,new F,new F],Ft=new F,It=new Nt,Lt=new F,Rt=new F,zt=new F,Bt=new F,Vt=new F,Ht=new F,Ut=new F,Wt=new F,Gt=new F,Kt=new F;function qt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Kt.fromArray(e,a);let o=i.x*Math.abs(Kt.x)+i.y*Math.abs(Kt.y)+i.z*Math.abs(Kt.z),s=t.dot(Kt),c=n.dot(Kt),l=r.dot(Kt);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Jt=new Nt,Yt=new F,Xt=new F,Zt=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Jt.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yt.subVectors(e,this.center);let t=Yt.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Yt,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xt.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yt.copy(e.center).add(Xt)),this.expandByPoint(Yt.copy(e.center).sub(Xt))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qt=new F,$t=new F,en=new F,tn=new F,nn=new F,rn=new F,an=new F,on=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qt.copy(this.origin).addScaledVector(this.direction,t),Qt.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$t.copy(e).add(t).multiplyScalar(.5),en.copy(t).sub(e).normalize(),tn.copy(this.origin).sub($t);let i=e.distanceTo(t)*.5,a=-this.direction.dot(en),o=tn.dot(this.direction),s=-tn.dot(en),c=tn.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy($t).addScaledVector(en,d),f}intersectSphere(e,t){Qt.subVectors(e.center,this.origin);let n=Qt.dot(this.direction),r=Qt.dot(Qt)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Qt)!==null}intersectTriangle(e,t,n,r,i){nn.subVectors(t,e),rn.subVectors(n,e),an.crossVectors(nn,rn);let a=this.direction.dot(an),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;tn.subVectors(this.origin,e);let s=o*this.direction.dot(rn.crossVectors(tn,rn));if(s<0)return null;let c=o*this.direction.dot(nn.cross(tn));if(c<0||s+c>a)return null;let l=-o*tn.dot(an);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/cn.setFromMatrixColumn(e,0).length(),i=1/cn.setFromMatrixColumn(e,1).length(),a=1/cn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(un,e,dn)}lookAt(e,t,n){let r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),fn.crossVectors(n,mn),fn.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),fn.crossVectors(n,mn)),fn.normalize(),pn.crossVectors(mn,fn),r[0]=fn.x,r[4]=pn.x,r[8]=mn.x,r[1]=fn.y,r[5]=pn.y,r[9]=mn.y,r[2]=fn.z,r[6]=pn.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],ee=r[9],te=r[13],D=r[2],ne=r[6],re=r[10],ie=r[14],O=r[3],ae=r[7],oe=r[11],k=r[15];return i[0]=a*x+o*T+s*D+c*O,i[4]=a*S+o*E+s*ne+c*ae,i[8]=a*C+o*ee+s*re+c*oe,i[12]=a*w+o*te+s*ie+c*k,i[1]=l*x+u*T+d*D+f*O,i[5]=l*S+u*E+d*ne+f*ae,i[9]=l*C+u*ee+d*re+f*oe,i[13]=l*w+u*te+d*ie+f*k,i[2]=p*x+m*T+h*D+g*O,i[6]=p*S+m*E+h*ne+g*ae,i[10]=p*C+m*ee+h*re+g*oe,i[14]=p*w+m*te+h*ie+g*k,i[3]=_*x+v*T+y*D+b*O,i[7]=_*S+v*E+y*ne+b*ae,i[11]=_*C+v*ee+y*re+b*oe,i[15]=_*w+v*te+y*ie+b*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=cn.set(r[0],r[1],r[2]).length(),a=cn.set(r[4],r[5],r[6]).length(),o=cn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],ln.copy(this);let s=1/i,c=1/a,l=1/o;return ln.elements[0]*=s,ln.elements[1]*=s,ln.elements[2]*=s,ln.elements[4]*=c,ln.elements[5]*=c,ln.elements[6]*=c,ln.elements[8]*=l,ln.elements[9]*=l,ln.elements[10]*=l,t.setFromRotationMatrix(ln),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=Je,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Je,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cn=new F,ln=new sn,un=new F(0,0,0),dn=new F(1,1,1),fn=new F,pn=new F,mn=new F,hn=new sn,gn=new it,_n=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(N(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-N(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(N(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-N(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(N(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-N(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gn.setFromEuler(this),this.setFromQuaternion(gn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER=`XYZ`;var vn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yn=0,bn=new F,xn=new it,Sn=new sn,Cn=new F,wn=new F,Tn=new F,En=new it,Dn=new F(1,0,0),On=new F(0,1,0),kn=new F(0,0,1),An={type:`added`},jn={type:`removed`},Mn={type:`childadded`,child:null},Nn={type:`childremoved`,child:null},Pn=class e extends Ye{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=$e(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new _n,r=new it,i=new F(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sn},normalMatrix:{value:new I}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xn.setFromAxisAngle(e,t),this.quaternion.multiply(xn),this}rotateOnWorldAxis(e,t){return xn.setFromAxisAngle(e,t),this.quaternion.premultiply(xn),this}rotateX(e){return this.rotateOnAxis(Dn,e)}rotateY(e){return this.rotateOnAxis(On,e)}rotateZ(e){return this.rotateOnAxis(kn,e)}translateOnAxis(e,t){return bn.copy(e).applyQuaternion(this.quaternion),this.position.add(bn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dn,e)}translateY(e){return this.translateOnAxis(On,e)}translateZ(e){return this.translateOnAxis(kn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cn.copy(e):Cn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(wn,Cn,this.up):Sn.lookAt(Cn,wn,this.up),this.quaternion.setFromRotationMatrix(Sn),r&&(Sn.extractRotation(r.matrixWorld),xn.setFromRotationMatrix(Sn),this.quaternion.premultiply(xn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(An),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jn),Nn.child=e,this.dispatchEvent(Nn),Nn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(An),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wn,e,Tn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wn,En,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Pn.DEFAULT_UP=new F(0,1,0),Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new F,In=new F,Ln=new F,Rn=new F,zn=new F,Bn=new F,Vn=new F,Hn=new F,Un=new F,Wn=new F,Gn=new Ot,Kn=new Ot,qn=new Ot,Jn=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Fn.subVectors(e,t),r.cross(Fn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Fn.subVectors(r,t),In.subVectors(n,t),Ln.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(In),s=Fn.dot(Ln),c=In.dot(In),l=In.dot(Ln),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rn)!==null&&Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Rn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Rn.x),s.addScaledVector(a,Rn.y),s.addScaledVector(o,Rn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Gn.setScalar(0),Kn.setScalar(0),qn.setScalar(0),Gn.fromBufferAttribute(e,t),Kn.fromBufferAttribute(e,n),qn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gn,i.x),a.addScaledVector(Kn,i.y),a.addScaledVector(qn,i.z),a}static isFrontFacing(e,t,n,r){return Fn.subVectors(n,t),In.subVectors(e,t),Fn.cross(In).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Fn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;zn.subVectors(r,n),Bn.subVectors(i,n),Hn.subVectors(e,n);let s=zn.dot(Hn),c=Bn.dot(Hn);if(s<=0&&c<=0)return t.copy(n);Un.subVectors(e,r);let l=zn.dot(Un),u=Bn.dot(Un);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(zn,a);Wn.subVectors(e,i);let f=zn.dot(Wn),p=Bn.dot(Wn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Bn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Vn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Vn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(zn,a).addScaledVector(Bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Zn={h:0,s:0,l:0};function Qn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var $n=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ve){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_t.workingColorSpace){if(e=et(e,1),t=N(t,0,1),n=N(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Qn(i,r,e+1/3),this.g=Qn(i,r,e),this.b=Qn(i,r,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,t=Ve){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ve){let n=Yn[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vt(e.r),this.g=vt(e.g),this.b=vt(e.b),this}copyLinearToSRGB(e){return this.r=yt(e.r),this.g=yt(e.g),this.b=yt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ve){return _t.workingToColorSpace(er.copy(this),e),Math.round(N(er.r*255,0,255))*65536+Math.round(N(er.g*255,0,255))*256+Math.round(N(er.b*255,0,255))}getHexString(e=Ve){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(er.copy(this),t);let n=er.r,r=er.g,i=er.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(er.copy(this),t),e.r=er.r,e.g=er.g,e.b=er.b,e}getStyle(e=Ve){_t.workingToColorSpace(er.copy(this),e);let t=er.r,n=er.g,r=er.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Zn);let n=tt(Xn.h,Zn.h,t),r=tt(Xn.s,Zn.s,t),i=tt(Xn.l,Zn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},er=new $n;$n.NAMES=Yn;var tr=0,nr=class extends Ye{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=$e(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $n(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ge,this.stencilZFail=Ge,this.stencilZPass=Ge,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rr=class extends nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new $n(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ir=new F,ar=new P,or=0,sr=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:or++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ke,this.updateRanges=[],this.gpuType=_,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXY(t,ar.x,ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix4(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyNormalMatrix(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.transformDirection(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=nt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nt(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nt(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nt(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),r=rt(r,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},cr=class extends sr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lr=class extends sr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ur=class extends sr{constructor(e,t,n){super(new Float32Array(e),t,n)}},dr=0,fr=new sn,pr=new Pn,mr=new F,hr=new Nt,gr=new Nt,_r=new F,vr=class e extends Ye{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=$e(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ct(e)?lr:cr)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new I().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fr.makeRotationFromQuaternion(e),this.applyMatrix4(fr),this}rotateX(e){return fr.makeRotationX(e),this.applyMatrix4(fr),this}rotateY(e){return fr.makeRotationY(e),this.applyMatrix4(fr),this}rotateZ(e){return fr.makeRotationZ(e),this.applyMatrix4(fr),this}translate(e,t,n){return fr.makeTranslation(e,t,n),this.applyMatrix4(fr),this}scale(e,t,n){return fr.makeScale(e,t,n),this.applyMatrix4(fr),this}lookAt(e){return pr.lookAt(e),pr.updateMatrix(),this.applyMatrix4(pr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ur(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hr.setFromBufferAttribute(n),this.morphTargetsRelative?(_r.addVectors(this.boundingBox.min,hr.min),this.boundingBox.expandByPoint(_r),_r.addVectors(this.boundingBox.max,hr.max),this.boundingBox.expandByPoint(_r)):(this.boundingBox.expandByPoint(hr.min),this.boundingBox.expandByPoint(hr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);else if(e){let n=this.boundingSphere.center;if(hr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gr.setFromBufferAttribute(n),this.morphTargetsRelative?(_r.addVectors(hr.min,gr.min),hr.expandByPoint(_r),_r.addVectors(hr.max,gr.max),hr.expandByPoint(_r)):(hr.expandByPoint(gr.min),hr.expandByPoint(gr.max))}hr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_r.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_r));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_r.fromBufferAttribute(a,t),o&&(mr.fromBufferAttribute(e,t),_r.add(mr)),r=Math.max(r,n.distanceToSquared(_r))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new sr(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let c=new F,l=new F,u=new F,d=new P,f=new P,p=new P,m=new F,h=new F;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new F,y=new F,b=new F,x=new F;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new sr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_r.fromBufferAttribute(e,t),_r.normalize(),e.setXYZ(t,_r.x,_r.y,_r.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new sr(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},yr=new sn,br=new on,xr=new Zt,Sr=new F,Cr=new F,wr=new F,Tr=new F,Er=new F,Dr=new F,Or=new F,kr=new F,Ar=class extends Pn{constructor(e=new vr,t=new rr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Dr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Er.fromBufferAttribute(s,e),a?Dr.addScaledVector(Er,r):Dr.addScaledVector(Er.sub(t),r))}t.add(Dr)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(i),br.copy(e.ray).recast(e.near),xr.containsPoint(br.origin)===!1&&(br.intersectSphere(xr,Sr)===null||br.origin.distanceToSquared(Sr)>(e.far-e.near)**2)||(yr.copy(i).invert(),br.copy(e.ray).applyMatrix4(yr),(n.boundingBox===null||br.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,br)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Mr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Mr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Mr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Mr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function jr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;kr.copy(s),kr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(kr);return l<n.near||l>n.far?null:{distance:l,point:kr.clone(),object:e}}function Mr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Cr),e.getVertexPosition(c,wr),e.getVertexPosition(l,Tr);let u=jr(e,t,n,r,Cr,wr,Tr,Or);if(u){let e=new F;Jn.getBarycoord(Or,Cr,wr,Tr,e),i&&(u.uv=Jn.getInterpolatedAttribute(i,s,c,l,e,new P)),a&&(u.uv1=Jn.getInterpolatedAttribute(a,s,c,l,e,new P)),o&&(u.normal=Jn.getInterpolatedAttribute(o,s,c,l,e,new F),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new F,materialIndex:0};Jn.getNormal(Cr,wr,Tr,t.normal),u.face=t,u.barycoord=e}return u}var Nr=class e extends vr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ur(c,3)),this.setAttribute(`normal`,new ur(l,3)),this.setAttribute(`uv`,new ur(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,ee=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)ee[e]=(s*v-b)*r,ee[t]=o*i,ee[n]=S,c.push(ee.x,ee.y,ee.z),ee[e]=0,ee[t]=0,ee[n]=m>0?1:-1,l.push(ee.x,ee.y,ee.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Pr(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Fr(e){let t={};for(let n=0;n<e.length;n++){let r=Pr(e[n]);for(let e in r)t[e]=r[e]}return t}function Ir(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Lr(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_t.workingColorSpace}var Rr={clone:Pr,merge:Fr},zr=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Br=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vr=class extends nr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zr,this.fragmentShader=Br,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=Ir(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Hr=class extends Pn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=Je,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ur=new F,Wr=new P,Gr=new P,Kr=class extends Hr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qe*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ze*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qe*2*Math.atan(Math.tan(Ze*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z)}getViewSize(e,t){return this.getViewBounds(e,Wr,Gr),t.subVectors(Gr,Wr)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ze*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qr=-90,Jr=1,Yr=class extends Pn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kr(qr,Jr,e,t);r.layers=this.layers,this.add(r);let i=new Kr(qr,Jr,e,t);i.layers=this.layers,this.add(i);let a=new Kr(qr,Jr,e,t);a.layers=this.layers,this.add(a);let o=new Kr(qr,Jr,e,t);o.layers=this.layers,this.add(o);let s=new Kr(qr,Jr,e,t);s.layers=this.layers,this.add(s);let c=new Kr(qr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xr=class extends Dt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zr=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Xr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Nr(5,5,5),i=new Vr({name:`CubemapFromEquirect`,uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ar(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new Yr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Qr=class extends Pn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},$r={type:`move`},ei=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($r)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ti=class extends Pn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=class extends Dt{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ri=class extends sr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ii=new F,ai=new F,oi=new I,si=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ii.subVectors(n,t).cross(ai.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ii),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||oi.getNormalMatrix(e),r=this.coplanarPoint(ii).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new Zt,li=new P(.5,.5),ui=new F,di=class{constructor(e=new si,t=new si,n=new si,r=new si,i=new si,a=new si){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Je,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){return ci.center.set(0,0,0),ci.radius=.7071067811865476+li.distanceTo(e.center),ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ui.x=r.normal.x>0?e.max.x:e.min.x,ui.y=r.normal.y>0?e.max.y:e.min.y,ui.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ui)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fi=class extends Dt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class extends Dt{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=ee,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ct(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mi=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hi=class e extends vr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ur(p,3)),this.setAttribute(`normal`,new ur(m,3)),this.setAttribute(`uv`,new ur(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},gi=class extends nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ze,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_i=class extends nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yi(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var bi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},xi=class extends bi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case Re:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case Re:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Si=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ci=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wi=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vi(t,this.TimeBufferType),this.values=vi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vi(e.times,Array),values:vi(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ci(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Si(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xi(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case Fe:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&yi(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};wi.prototype.ValueTypeName=``,wi.prototype.TimeBufferType=Float32Array,wi.prototype.ValueBufferType=Float32Array,wi.prototype.DefaultInterpolation=Pe;var Ti=class extends wi{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName=`bool`,Ti.prototype.ValueBufferType=Array,Ti.prototype.DefaultInterpolation=Ne,Ti.prototype.InterpolantFactoryMethodLinear=void 0,Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends wi{constructor(e,t,n,r){super(e,t,n,r)}};Ei.prototype.ValueTypeName=`color`;var Di=class extends wi{constructor(e,t,n,r){super(e,t,n,r)}};Di.prototype.ValueTypeName=`number`;var Oi=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)it.slerpFlat(i,0,a,c-o,a,c,s);return i}},ki=class extends wi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Oi(this.times,this.values,this.getValueSize(),e)}};ki.prototype.ValueTypeName=`quaternion`,ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends wi{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName=`string`,Ai.prototype.ValueBufferType=Array,Ai.prototype.DefaultInterpolation=Ne,Ai.prototype.InterpolantFactoryMethodLinear=void 0,Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends wi{constructor(e,t,n,r){super(e,t,n,r)}};ji.prototype.ValueTypeName=`vector`;var Mi=class extends Hr{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ni=class extends vr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Pi=class extends Kr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Fi=`\\[\\]\\.:\\/`,Ii=RegExp(`[\\[\\]\\.:\\/]`,`g`),Li=`[^\\[\\]\\.:\\/]`,Ri=`[^`+Fi.replace(`\\.`,``)+`]`,zi=`((?:WC+[\\/:])*)`.replace(`WC`,Li),Bi=`(WCOD+)?`.replace(`WCOD`,Ri),Vi=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Li),Hi=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Li),Ui=RegExp(`^`+zi+Bi+Vi+Hi+`$`),Wi=[`material`,`materials`,`bones`,`map`],Gi=class{constructor(e,t,n){let r=n||Ki.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ki=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ii,``)}static parseTrackName(e){let t=Ui.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Wi.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ki.Composite=Gi,Ki.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ki.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ki.prototype.GetterByBindingType=[Ki.prototype._getValue_direct,Ki.prototype._getValue_array,Ki.prototype._getValue_arrayElement,Ki.prototype._getValue_toArray],Ki.prototype.SetterByBindingTypeAndVersioning=[[Ki.prototype._setValue_direct,Ki.prototype._setValue_direct_setNeedsUpdate,Ki.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ki.prototype._setValue_array,Ki.prototype._setValue_array_setNeedsUpdate,Ki.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ki.prototype._setValue_arrayElement,Ki.prototype._setValue_arrayElement_setNeedsUpdate,Ki.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ki.prototype._setValue_fromArray,Ki.prototype._setValue_fromArray_setNeedsUpdate,Ki.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function qi(e,t,n,r){let i=Ji(r);switch(n){case w:return e*t;case D:return e*t/i.components*i.byteLength;case ne:return e*t/i.components*i.byteLength;case re:return e*t*2/i.components*i.byteLength;case ie:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:return e*t*4/i.components*i.byteLength;case O:return e*t*4/i.components*i.byteLength;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case k:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:case de:return Math.max(e,16)*Math.max(t,8)/4;case ce:case ue:return Math.max(e,8)*Math.max(t,8)/2;case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case A:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case j:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case M:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ji(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function Yi(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Xi(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var L={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},R={common:{diffuse:{value:new $n(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I}},envmap:{envMap:{value:null},envMapRotation:{value:new I},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $n(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $n(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0},uvTransform:{value:new I}},sprite:{diffuse:{value:new $n(16777215)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}}},Zi={basic:{uniforms:Fr([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.fog]),vertexShader:L.meshbasic_vert,fragmentShader:L.meshbasic_frag},lambert:{uniforms:Fr([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new $n(0)}}]),vertexShader:L.meshlambert_vert,fragmentShader:L.meshlambert_frag},phong:{uniforms:Fr([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new $n(0)},specular:{value:new $n(1118481)},shininess:{value:30}}]),vertexShader:L.meshphong_vert,fragmentShader:L.meshphong_frag},standard:{uniforms:Fr([R.common,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.roughnessmap,R.metalnessmap,R.fog,R.lights,{emissive:{value:new $n(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:L.meshphysical_vert,fragmentShader:L.meshphysical_frag},toon:{uniforms:Fr([R.common,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.gradientmap,R.fog,R.lights,{emissive:{value:new $n(0)}}]),vertexShader:L.meshtoon_vert,fragmentShader:L.meshtoon_frag},matcap:{uniforms:Fr([R.common,R.bumpmap,R.normalmap,R.displacementmap,R.fog,{matcap:{value:null}}]),vertexShader:L.meshmatcap_vert,fragmentShader:L.meshmatcap_frag},points:{uniforms:Fr([R.points,R.fog]),vertexShader:L.points_vert,fragmentShader:L.points_frag},dashed:{uniforms:Fr([R.common,R.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:L.linedashed_vert,fragmentShader:L.linedashed_frag},depth:{uniforms:Fr([R.common,R.displacementmap]),vertexShader:L.depth_vert,fragmentShader:L.depth_frag},normal:{uniforms:Fr([R.common,R.bumpmap,R.normalmap,R.displacementmap,{opacity:{value:1}}]),vertexShader:L.meshnormal_vert,fragmentShader:L.meshnormal_frag},sprite:{uniforms:Fr([R.sprite,R.fog]),vertexShader:L.sprite_vert,fragmentShader:L.sprite_frag},background:{uniforms:{uvTransform:{value:new I},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:L.background_vert,fragmentShader:L.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I}},vertexShader:L.backgroundCube_vert,fragmentShader:L.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:L.cube_vert,fragmentShader:L.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:L.equirect_vert,fragmentShader:L.equirect_frag},distanceRGBA:{uniforms:Fr([R.common,R.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:L.distanceRGBA_vert,fragmentShader:L.distanceRGBA_frag},shadow:{uniforms:Fr([R.lights,R.fog,{color:{value:new $n(0)},opacity:{value:1}}]),vertexShader:L.shadow_vert,fragmentShader:L.shadow_frag}};Zi.physical={uniforms:Fr([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I},sheen:{value:0},sheenColor:{value:new $n(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I},attenuationDistance:{value:0},attenuationColor:{value:new $n(0)},specularColor:{value:new $n(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I}}]),vertexShader:L.meshphysical_vert,fragmentShader:L.meshphysical_frag};var Qi={r:0,b:0,g:0},$i=new _n,ea=new sn;function ta(e,t,n,r,i,a,o){let s=new $n(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new Ar(new Nr(1,1,1),new Vr({name:`BackgroundCubeMaterial`,uniforms:Pr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),$i.copy(n.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ea.makeRotationFromEuler($i)),u.material.toneMapped=_t.getTransfer(r.colorSpace)!==We,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new Ar(new hi(2,2),new Vr({name:`BackgroundMaterial`,uniforms:Pr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=_t.getTransfer(r.colorSpace)!==We,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(Qi,Lr(e)),r.buffers.color.setClear(Qi.r,Qi.g,Qi.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function na(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ra(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function ia(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function aa(e){let t=this,n=null,r=0,i=!1,a=!1,o=new si,s=new I,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function oa(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}{let a=r.image;if(a&&a.height>0){let o=new Zr(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var sa=4,ca=[.125,.215,.35,.446,.526,.582],la=20,ua=new Mi,da=new $n,fa=null,pa=0,ma=0,ha=!1,ga=(1+Math.sqrt(5))/2,_a=1/ga,va=[new F(-ga,_a,0),new F(ga,_a,0),new F(-_a,0,ga),new F(_a,0,ga),new F(0,ga,-_a),new F(0,ga,_a),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],ya=new F,ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ya}=i;fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ea(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ta(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fa,pa,ma),this._renderer.xr.enabled=ha,e.scissorTest=!1,Ca(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:c,minFilter:c,generateMipmaps:!1,type:v,format:E,colorSpace:He,depthBuffer:!1},r=Sa(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sa(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xa(r)),this._blurMaterial=wa(r,e,t)}return r}_compileMaterial(e){let t=new Ar(this._lodPlanes[0],e);this._renderer.compile(t,ua)}_sceneToCubeUV(e,t,n,r,i){let a=new Kr(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(da),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new rr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new Ar(new Nr,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(da),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Ca(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ea()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ta());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new Ar(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Ca(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,ua)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=va[(r-t-1)%va.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new Ar(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):la;m>la&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${la}`);let h=[],g=0;for(let e=0;e<la;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Ca(t,3*v*(r>_-sa?r-_+sa:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,ua)}};function xa(e){let t=[],n=[],r=[],i=e,a=e-sa+1+ca.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-sa?s=ca[o-e+sa-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new vr;h.setAttribute(`position`,new sr(f,3)),h.setAttribute(`uv`,new sr(p,2)),h.setAttribute(`faceIndex`,new sr(m,1)),t.push(h),i>sa&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function Sa(e,t,n){let r=new At(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Ca(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function wa(e,t,n){let r=new Float32Array(la),i=new F(0,1,0);return new Vr({name:`SphericalGaussianBlur`,defines:{n:la,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Da(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ta(){return new Vr({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Da(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ea(){return new Vr({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Da(){return`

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
	`}function Oa(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new ba(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new ba(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function ka(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ft(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Aa(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(ct(n)?lr:cr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ja(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Ma(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Na(e,t,n){let r=new WeakMap,i=new Ot;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new jt(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new P(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Pa(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Fa=new Dt,Ia=new pi(1,1),La=new jt,Ra=new Mt,za=new Xr,Ba=[],Va=[],Ha=new Float32Array(16),Ua=new Float32Array(9),Wa=new Float32Array(4);function Ga(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ba[i];if(a===void 0&&(a=new Float32Array(i),Ba[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ka(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function qa(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ja(e,t){let n=Va[t];n===void 0&&(n=new Int32Array(t),Va[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ya(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Xa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ka(n,t))return;e.uniform2fv(this.addr,t),qa(n,t)}}function Za(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ka(n,t))return;e.uniform3fv(this.addr,t),qa(n,t)}}function Qa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ka(n,t))return;e.uniform4fv(this.addr,t),qa(n,t)}}function $a(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ka(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),qa(n,t)}else{if(Ka(n,r))return;Wa.set(r),e.uniformMatrix2fv(this.addr,!1,Wa),qa(n,r)}}function eo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ka(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),qa(n,t)}else{if(Ka(n,r))return;Ua.set(r),e.uniformMatrix3fv(this.addr,!1,Ua),qa(n,r)}}function to(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ka(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),qa(n,t)}else{if(Ka(n,r))return;Ha.set(r),e.uniformMatrix4fv(this.addr,!1,Ha),qa(n,r)}}function no(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ro(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ka(n,t))return;e.uniform2iv(this.addr,t),qa(n,t)}}function io(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ka(n,t))return;e.uniform3iv(this.addr,t),qa(n,t)}}function ao(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ka(n,t))return;e.uniform4iv(this.addr,t),qa(n,t)}}function oo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function so(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ka(n,t))return;e.uniform2uiv(this.addr,t),qa(n,t)}}function co(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ka(n,t))return;e.uniform3uiv(this.addr,t),qa(n,t)}}function lo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ka(n,t))return;e.uniform4uiv(this.addr,t),qa(n,t)}}function uo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Ia.compareFunction=515,a=Ia):a=Fa,n.setTexture2D(t||a,i)}function fo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ra,i)}function po(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||za,i)}function mo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||La,i)}function ho(e){switch(e){case 5126:return Ya;case 35664:return Xa;case 35665:return Za;case 35666:return Qa;case 35674:return $a;case 35675:return eo;case 35676:return to;case 5124:case 35670:return no;case 35667:case 35671:return ro;case 35668:case 35672:return io;case 35669:case 35673:return ao;case 5125:return oo;case 36294:return so;case 36295:return co;case 36296:return lo;case 35678:case 36198:case 36298:case 36306:case 35682:return uo;case 35679:case 36299:case 36307:return fo;case 35680:case 36300:case 36308:case 36293:return po;case 36289:case 36303:case 36311:case 36292:return mo}}function go(e,t){e.uniform1fv(this.addr,t)}function _o(e,t){let n=Ga(t,this.size,2);e.uniform2fv(this.addr,n)}function vo(e,t){let n=Ga(t,this.size,3);e.uniform3fv(this.addr,n)}function yo(e,t){let n=Ga(t,this.size,4);e.uniform4fv(this.addr,n)}function bo(e,t){let n=Ga(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xo(e,t){let n=Ga(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function So(e,t){let n=Ga(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Co(e,t){e.uniform1iv(this.addr,t)}function wo(e,t){e.uniform2iv(this.addr,t)}function To(e,t){e.uniform3iv(this.addr,t)}function Eo(e,t){e.uniform4iv(this.addr,t)}function Do(e,t){e.uniform1uiv(this.addr,t)}function Oo(e,t){e.uniform2uiv(this.addr,t)}function ko(e,t){e.uniform3uiv(this.addr,t)}function Ao(e,t){e.uniform4uiv(this.addr,t)}function jo(e,t,n){let r=this.cache,i=t.length,a=Ja(n,i);Ka(r,a)||(e.uniform1iv(this.addr,a),qa(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Fa,a[e])}function Mo(e,t,n){let r=this.cache,i=t.length,a=Ja(n,i);Ka(r,a)||(e.uniform1iv(this.addr,a),qa(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ra,a[e])}function No(e,t,n){let r=this.cache,i=t.length,a=Ja(n,i);Ka(r,a)||(e.uniform1iv(this.addr,a),qa(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||za,a[e])}function Po(e,t,n){let r=this.cache,i=t.length,a=Ja(n,i);Ka(r,a)||(e.uniform1iv(this.addr,a),qa(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||La,a[e])}function Fo(e){switch(e){case 5126:return go;case 35664:return _o;case 35665:return vo;case 35666:return yo;case 35674:return bo;case 35675:return xo;case 35676:return So;case 5124:case 35670:return Co;case 35667:case 35671:return wo;case 35668:case 35672:return To;case 35669:case 35673:return Eo;case 5125:return Do;case 36294:return Oo;case 36295:return ko;case 36296:return Ao;case 35678:case 36198:case 36298:case 36306:case 35682:return jo;case 35679:case 36299:case 36307:return Mo;case 35680:case 36300:case 36308:case 36293:return No;case 36289:case 36303:case 36311:case 36292:return Po}}var Io=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ho(t.type)}},Lo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fo(t.type)}},Ro=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},zo=/(\w+)(\])?(\[|\.)?/g;function Bo(e,t){e.seq.push(t),e.map[t.id]=t}function Vo(e,t,n){let r=e.name,i=r.length;for(zo.lastIndex=0;;){let a=zo.exec(r),o=zo.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Bo(n,l===void 0?new Io(s,e,t):new Lo(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ro(s),Bo(n,e)),n=e}}}var Ho=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Vo(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Uo(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Wo=37297,Go=0;function Ko(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var qo=new I;function Jo(e){_t._getMatrix(qo,_t.workingColorSpace,e);let t=`mat3( ${qo.elements.map(e=>e.toFixed(4))} )`;switch(_t.getTransfer(e)){case Ue:return[t,`LinearTransferOETF`];case We:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Yo(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ko(e.getShaderSource(t),r)}return i}function Xo(e,t){let n=Jo(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function Zo(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Qo=new F;function $o(){return _t.getLuminanceCoefficients(Qo),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Qo.x.toFixed(4)}, ${Qo.y.toFixed(4)}, ${Qo.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function es(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(rs).join(`
`)}function ts(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ns(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function rs(e){return e!==``}function is(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function as(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var os=/^[ \t]*#include +<([\w\d./]+)>/gm;function ss(e){return e.replace(os,ls)}var cs=new Map;function ls(e,t){let n=L[t];if(n===void 0){let e=cs.get(t);if(e!==void 0)n=L[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return ss(n)}var us=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ds(e){return e.replace(us,fs)}function fs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ps(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function ms(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function hs(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function gs(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function _s(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function vs(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function ys(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ms(n),l=hs(n),u=gs(n),d=_s(n),f=vs(n),p=es(n),m=ts(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(rs).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(rs).join(`
`),_.length>0&&(_+=`
`)):(g=[ps(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(rs).join(`
`),_=[ps(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:L.tonemapping_pars_fragment,n.toneMapping===0?``:Zo(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,L.colorspace_pars_fragment,Xo(`linearToOutputTexel`,n.outputColorSpace),$o(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(rs).join(`
`)),o=ss(o),o=is(o,n),o=as(o,n),s=ss(s),s=is(s,n),s=as(s,n),o=ds(o),s=ds(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Uo(i,i.VERTEX_SHADER,y),S=Uo(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Yo(i,x,`vertex`),n=Yo(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Ho(i,h),T=ns(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Wo)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Go++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var bs=0,xs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ss(e),t.set(e,n)),n}},Ss=class{constructor(e){this.id=bs++,this.code=e,this.usedTimes=0}};function Cs(e,t,n,r,i,a,o){let s=new vn,c=new xs,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let ee,te,D,ne;if(C){let e=Zi[C];ee=e.vertexShader,te=e.fragmentShader}else ee=a.vertexShader,te=a.fragmentShader,c.update(a),D=c.getVertexShaderID(a),ne=c.getFragmentShaderID(a);let re=e.getRenderTarget(),ie=e.state.buffers.depth.getReversed(),O=_.isInstancedMesh===!0,ae=_.isBatchedMesh===!0,oe=!!a.map,k=!!a.matcap,se=!!x,ce=!!a.aoMap,le=!!a.lightMap,ue=!!a.bumpMap,de=!!a.normalMap,fe=!!a.displacementMap,pe=!!a.emissiveMap,me=!!a.metalnessMap,he=!!a.roughnessMap,ge=a.anisotropy>0,_e=a.clearcoat>0,ve=a.dispersion>0,ye=a.iridescence>0,be=a.sheen>0,A=a.transmission>0,xe=ge&&!!a.anisotropyMap,Se=_e&&!!a.clearcoatMap,Ce=_e&&!!a.clearcoatNormalMap,j=_e&&!!a.clearcoatRoughnessMap,we=ye&&!!a.iridescenceMap,M=ye&&!!a.iridescenceThicknessMap,Te=be&&!!a.sheenColorMap,Ee=be&&!!a.sheenRoughnessMap,De=!!a.specularMap,Oe=!!a.specularColorMap,ke=!!a.specularIntensityMap,Ae=A&&!!a.transmissionMap,je=A&&!!a.thicknessMap,Me=!!a.gradientMap,Ne=!!a.alphaMap,Pe=a.alphaTest>0,Fe=!!a.alphaHash,Ie=!!a.extensions,Le=0;a.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Le=e.toneMapping);let Re={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:ee,fragmentShader:te,defines:a.defines,customVertexShaderID:D,customFragmentShaderID:ne,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ae,batchingColor:ae&&_._colorsTexture!==null,instancing:O,instancingColor:O&&_.instanceColor!==null,instancingMorph:O&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?e.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:He,alphaToCoverage:!!a.alphaToCoverage,map:oe,matcap:k,envMap:se,envMapMode:se&&x.mapping,envMapCubeUVHeight:S,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:f&&fe,emissiveMap:pe,normalMapObjectSpace:de&&a.normalMapType===1,normalMapTangentSpace:de&&a.normalMapType===0,metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:xe,clearcoat:_e,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:j,dispersion:ve,iridescence:ye,iridescenceMap:we,iridescenceThicknessMap:M,sheen:be,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:A,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Pe,alphaHash:Fe,combine:a.combine,mapUv:oe&&h(a.map.channel),aoMapUv:ce&&h(a.aoMap.channel),lightMapUv:le&&h(a.lightMap.channel),bumpMapUv:ue&&h(a.bumpMap.channel),normalMapUv:de&&h(a.normalMap.channel),displacementMapUv:fe&&h(a.displacementMap.channel),emissiveMapUv:pe&&h(a.emissiveMap.channel),metalnessMapUv:me&&h(a.metalnessMap.channel),roughnessMapUv:he&&h(a.roughnessMap.channel),anisotropyMapUv:xe&&h(a.anisotropyMap.channel),clearcoatMapUv:Se&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:M&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&h(a.sheenRoughnessMap.channel),specularMapUv:De&&h(a.specularMap.channel),specularColorMapUv:Oe&&h(a.specularColorMap.channel),specularIntensityMapUv:ke&&h(a.specularIntensityMap.channel),transmissionMapUv:Ae&&h(a.transmissionMap.channel),thicknessMapUv:je&&h(a.thicknessMap.channel),alphaMapUv:Ne&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(de||ge),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(oe||Ne),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:oe&&a.map.isVideoTexture===!0&&_t.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&a.emissiveMap.isVideoTexture===!0&&_t.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ie&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&a.extensions.multiDraw===!0||ae)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Zi[t];n=Rr.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new ys(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function ws(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ts(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Es(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ds(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Ts),r.length>1&&r.sort(t||Es),i.length>1&&i.sort(t||Es)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function Os(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ds,e.set(t,[i])):n>=r.length?(i=new Ds,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ks(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new F,color:new $n};break;case`SpotLight`:n={position:new F,direction:new F,color:new $n,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new $n,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new $n,groundColor:new $n};break;case`RectAreaLight`:n={color:new $n,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}function As(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var js=0;function Ms(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ns(e){let t=new ks,n=As(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new F);let i=new F,a=new sn,o=new sn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Ms);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=R.LTC_FLOAT_1,r.rectAreaLTC2=R.LTC_FLOAT_2):(r.rectAreaLTC1=R.LTC_HALF_1,r.rectAreaLTC2=R.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=js++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Ps(e){let t=new Ns(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function Fs(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ps(e),t.set(n,[a])):r>=i.length?(a=new Ps(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Is=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ls=`uniform sampler2D shadow_pass;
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
}`;function Rs(e,t,n){let r=new di,i=new P,o=new P,s=new Ot,c=new gi({depthPacking:Be}),l=new _i,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:Is,fragmentShader:Ls}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new vr;h.setAttribute(`position`,new sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ar(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();if(i.multiply(g),o.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(o.x=Math.floor(d/g.x),i.x=o.x*g.x,f.mapSize.x=o.x),i.y>d&&(o.y=Math.floor(d/g.y),i.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:a,magFilter:a};f.map!==null&&f.map.dispose(),f.map=new At(i.x,i.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),r=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new At(i.x,i.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var zs={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Bs(e,t){function n(){let t=!1,n=new Ot,r=null,i=new Ot(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?pe(e.DEPTH_TEST):me(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=zs[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?pe(e.STENCIL_TEST):me(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new $n(0,0,0),w=0,T=!1,E=null,ee=null,te=null,D=null,ne=null,re=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,O=0,ae=e.getParameter(e.VERSION);ae.indexOf(`WebGL`)===-1?ae.indexOf(`OpenGL ES`)!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),ie=O>=2):(O=parseFloat(/^WebGL (\d)/.exec(ae)[1]),ie=O>=1);let oe=null,k={},se=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),le=new Ot().fromArray(se),ue=new Ot().fromArray(ce);function de(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let fe={};fe[e.TEXTURE_2D]=de(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=de(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=de(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=de(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),pe(e.DEPTH_TEST),o.setFunc(3),xe(!1),Se(1),pe(e.CULL_FACE),be(0);function pe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function me(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function he(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function ge(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function _e(t){return m!==t&&(e.useProgram(t),m=t,!0)}let ve={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ve[103]=e.MIN,ve[104]=e.MAX;let ye={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function be(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(me(e.BLEND),h=!1);else if(h===!1&&(pe(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(ve[n],ve[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(ye[r],ye[i],ye[o],ye[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function A(t,n){t.side===2?me(e.CULL_FACE):pe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),xe(r),t.blending===1&&t.transparent===!1?be(0):be(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),j(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?pe(e.SAMPLE_ALPHA_TO_COVERAGE):me(e.SAMPLE_ALPHA_TO_COVERAGE)}function xe(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function Se(t){t===0?me(e.CULL_FACE):(pe(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function Ce(t){t!==te&&(ie&&e.lineWidth(t),te=t)}function j(t,n,r){t?(pe(e.POLYGON_OFFSET_FILL),(D!==n||ne!==r)&&(e.polygonOffset(n,r),D=n,ne=r)):me(e.POLYGON_OFFSET_FILL)}function we(t){t?pe(e.SCISSOR_TEST):me(e.SCISSOR_TEST)}function M(t){t===void 0&&(t=e.TEXTURE0+re-1),oe!==t&&(e.activeTexture(t),oe=t)}function Te(t,n,r){r===void 0&&(r=oe===null?e.TEXTURE0+re-1:oe);let i=k[r];i===void 0&&(i={type:void 0,texture:void 0},k[r]=i),(i.type!==t||i.texture!==n)&&(oe!==r&&(e.activeTexture(r),oe=r),e.bindTexture(t,n||fe[t]),i.type=t,i.texture=n)}function Ee(){let t=k[oe];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ie(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Le(t){le.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),le.copy(t))}function Re(t){ue.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ue.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Be(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},oe=null,k={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new $n(0,0,0),w=0,T=!1,E=null,ee=null,te=null,D=null,ne=null,le.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:pe,disable:me,bindFramebuffer:he,drawBuffers:ge,useProgram:_e,setBlending:be,setMaterial:A,setFlipSided:xe,setCullFace:Se,setLineWidth:Ce,setPolygonOffset:j,setScissorTest:we,activeTexture:M,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:Ie,updateUBOMapping:ze,uniformBlockBinding:Be,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Le,viewport:Re,reset:Ve}}function Vs(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new P,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):lt(`canvas`)}function w(e,t,n){let r=1,i=Fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?Ue:_t.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function re(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=e.target;t.removeEventListener(`dispose`,ie),ae(t),t.isVideoTexture&&y.delete(t)}function O(e){let t=e.target;t.removeEventListener(`dispose`,O),k(t)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&oe(e),Object.keys(r).length===0&&x.delete(n)}f.remove(e)}function oe(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=x.get(r);delete i[n.__cacheKey],h.memory.textures--}function k(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let se=0;function ce(){se=0}function le(){let e=se;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),se+=1,e}function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,n){let r=f.get(t);if(t.isVideoTexture&&Ne(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function fe(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?xe(r,t,n):d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n)}function pe(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?xe(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function me(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Se(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let he={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},ge={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,he[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,he[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,he[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ge[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ge[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=ue(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function A(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=be(r.start,n.width,4),c=be(t.start,n.width,4);r.start<=i+1&&s===c&&be(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=e.getParameter(e.UNPACK_ROW_LENGTH),c=e.getParameter(e.UNPACK_SKIP_PIXELS),l=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,s),e.pixelStorei(e.UNPACK_SKIP_PIXELS,c),e.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function xe(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ye(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){d.activeTexture(e.TEXTURE0+r);let t=_t.getPrimaries(_t.workingColorSpace),c=n.colorSpace===``?null:_t.getPrimaries(n.colorSpace),l=n.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=w(n.image,!1,p.maxTextureSize);u=Pe(n,u);let f=m.convert(n.format,n.colorSpace),h=m.convert(n.type),g=D(n.internalFormat,f,h,n.colorSpace,n.isVideoTexture);ve(i,n);let _,v=n.mipmaps,y=n.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=re(n,u);if(n.isDepthTexture)g=ne(n.format===te,n.type),b&&(y?d.texStorage2D(e.TEXTURE_2D,1,g,u.width,u.height):d.texImage2D(e.TEXTURE_2D,0,g,u.width,u.height,0,f,h,null));else if(n.isDataTexture){if(v.length>0){y&&b&&d.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):d.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data);n.generateMipmaps=!1}else y?(b&&d.texStorage2D(e.TEXTURE_2D,S,g,u.width,u.height),x&&A(n,u,f,h)):d.texImage2D(e.TEXTURE_2D,0,g,u.width,u.height,0,f,h,u.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){y&&b&&d.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,u.depth);for(let t=0,r=v.length;t<r;t++)if(_=v[t],n.format!==1023){if(f!==null){if(y){if(x){if(n.layerUpdates.size>0){let r=qi(_.width,_.height,n.format,n.type);for(let i of n.layerUpdates){let n=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,f,n)}n.clearLayerUpdates()}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,u.depth,f,_.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,u.depth,0,_.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,u.depth,f,h,_.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,u.depth,0,f,h,_.data)}else{y&&b&&d.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):d.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data):f===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,_.data):d.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(n.isDataArrayTexture){if(y){if(b&&d.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,u.width,u.height,u.depth),x){if(n.layerUpdates.size>0){let t=qi(u.width,u.height,n.format,n.type);for(let r of n.layerUpdates){let n=u.data.subarray(r*t/u.data.BYTES_PER_ELEMENT,(r+1)*t/u.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,u.width,u.height,1,f,h,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,g,u.width,u.height,u.depth,0,f,h,u.data)}else if(n.isData3DTexture)y?(b&&d.texStorage3D(e.TEXTURE_3D,S,g,u.width,u.height,u.depth),x&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)):d.texImage3D(e.TEXTURE_3D,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(n.isFramebufferTexture){if(b){if(y)d.texStorage2D(e.TEXTURE_2D,S,g,u.width,u.height);else{let t=u.width,n=u.height;for(let r=0;r<S;r++)d.texImage2D(e.TEXTURE_2D,r,g,t,n,0,f,h,null),t>>=1,n>>=1}}}else if(v.length>0){if(y&&b){let t=Fe(v[0]);d.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f,h,_):d.texImage2D(e.TEXTURE_2D,t,g,f,h,_);n.generateMipmaps=!1}else if(y){if(b){let t=Fe(u);d.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,f,h,u)}else d.texImage2D(e.TEXTURE_2D,0,g,f,h,u);T(n)&&E(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Se(t,n,r){if(n.image.length!==6)return;let i=ye(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=_t.getPrimaries(_t.workingColorSpace),s=n.colorSpace===``?null:_t.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=w(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Pe(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=D(n.internalFormat,g,_,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=re(n,h);ve(e.TEXTURE_CUBE_MAP,n);let C;if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Fe(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}T(n)&&E(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ce(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=D(r.internalFormat,s,c,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Me(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,je(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function j(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=je(n);Me(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=D(a.internalFormat,o,s,a.colorSpace),l=je(n);r&&Me(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):Me(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,n){if(n&&n.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let r=f.get(n.depthTexture);r.__renderTarget=n,r.__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),de(n.depthTexture,0);let i=r.__webglTexture,a=je(n);if(n.depthTexture.format===1026)Me(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0);else if(n.depthTexture.format===1027)Me(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0);else throw Error(`Unknown depthTexture format`)}function M(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?we(n.__webglFramebuffer[0],t):we(n.__webglFramebuffer,t)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),j(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),j(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}d.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){let i=f.get(t);n!==void 0&&Ce(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&M(t)}function Ee(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,O);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Me(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=D(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),l=je(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),j(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ve(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Ce(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);T(n)&&E(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ve(s,i),Ce(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),T(i)&&E(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ve(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Ce(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);T(n)&&E(a),d.unbindTexture()}t.depthBuffer&&M(t)}function De(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(T(r)){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),E(t),d.unbindTexture()}}}let Oe=[],ke=[];function Ae(t){if(t.samples>0){if(Me(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let l=t.texture.mipmaps;l&&l.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Oe.length=0,ke.length=0,Oe.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.resolveDepthBuffer===!1&&(Oe.push(o),ke.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ke)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Oe))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function je(e){return Math.min(p.maxSamples,e.samples)}function Me(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ne(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_t.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function Fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=le,this.resetTextureUnits=ce,this.setTexture2D=de,this.setTexture2DArray=fe,this.setTexture3D=pe,this.setTextureCube=me,this.rebindTextures=Te,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=M,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Me}function Hs(e,t){function n(n,r=``){let i,a=_t.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Us=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ws=`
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

}`,Gs=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vr({vertexShader:Us,fragmentShader:Ws,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ar(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ks=class extends Ye{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new Gs,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new P,D=null,ne=new Kr;ne.viewport=new Ot;let re=new Kr;re.viewport=new Ot;let ie=[ne,re],O=new Pi,ae=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ei,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ei,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ei,C[e]=t),t.getHandSpace()};function k(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,k),r.removeEventListener(`selectstart`,k),r.removeEventListener(`selectend`,k),r.removeEventListener(`squeeze`,k),r.removeEventListener(`squeezestart`,k),r.removeEventListener(`squeezeend`,k),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ae=null,oe=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,k),r.addEventListener(`selectstart`,k),r.addEventListener(`selectend`,k),r.addEventListener(`squeeze`,k),r.addEventListener(`squeezestart`,k),r.addEventListener(`squeezeend`,k),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?te:ee,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new At(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new pi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new At(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ge.setContext(r),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let le=new F,ue=new F;function de(e,t,n){le.setFromMatrixPosition(t.matrixWorld),ue.setFromMatrixPosition(n.matrixWorld);let r=le.distanceTo(ue),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function fe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),O.near=re.near=ne.near=t,O.far=re.far=ne.far=n,(ae!==O.near||oe!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),ae=O.near,oe=O.far),O.layers.mask=e.layers.mask|6,ne.layers.mask=O.layers.mask&3,re.layers.mask=O.layers.mask&5;let i=e.parent,a=O.cameras;fe(O,i);for(let e=0;e<a.length;e++)fe(a[e],i);a.length===2?de(O,ne,re):O.projectionMatrix.copy(ne.projectionMatrix),pe(e,O,i)};function pe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Qe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(O)},this.getCameraTexture=function(e){return v[e]};let me=null;function he(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ie[n];o===void 0&&(o=new Kr,o.layers.enable(n),o.viewport=new Ot,ie[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new mi,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}me&&me(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let ge=new Yi;ge.setAnimationLoop(he),this.setAnimationLoop=function(e){me=e},this.dispose=function(){}}},qs=new _n,Js=new sn;function Ys(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Lr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,qs.copy(o),qs.x*=-1,qs.y*=-1,qs.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),e.envMapRotation.value.setFromMatrix4(Js.makeRotationFromEuler(qs)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Xs(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Zs=class{constructor(e={}){let{canvas:t=ut(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=new Uint32Array(4),g=new Int32Array(4),_=null,y=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=Ve;let w=0,T=0,E=null,ee=-1,te=null,D=new Ot,ne=new Ot,re=null,ie=new $n(0),O=0,ae=t.width,oe=t.height,k=1,se=null,ce=null,le=new Ot(0,0,ae,oe),ue=new Ot(0,0,ae,oe),de=!1,fe=new di,pe=!1,me=!1,he=new sn,ge=new F,_e=new Ot,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return E===null?k:1}let A=n;function xe(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Ye,!1),t.addEventListener(`webglcontextrestored`,Xe,!1),t.addEventListener(`webglcontextcreationerror`,Ze,!1),A===null){let t=`webgl2`;if(A=xe(t,e),A===null)throw xe(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let Se,Ce,j,we,M,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ue,We,Ge;function Ke(){Se=new ka(A),Se.init(),Ue=new Hs(A,Se),Ce=new ia(A,Se,e,Ue),j=new Bs(A,Se),Ce.reversedDepthBuffer&&p&&j.buffers.depth.setReversed(!0),we=new Ma(A),M=new ws,Te=new Vs(A,Se,j,M,Ce,Ue,we),Ee=new oa(S),De=new Oa(S),Oe=new Xi(A),We=new na(A,Oe),ke=new Aa(A,Oe,we,We),Ae=new Pa(A,ke,Oe,we),Re=new Na(A,Ce,Te),Fe=new aa(M),je=new Cs(S,Ee,De,Se,Ce,We,Fe),Me=new Ys(S,M),Ne=new Os,Pe=new Fs(Se),Le=new ta(S,Ee,De,j,Ae,m,s),Ie=new Rs(S,Ae,Ce),Ge=new Xs(A,we,Ce,j),ze=new ra(A,Se,we),Be=new ja(A,Se,we),we.programs=je.programs,S.capabilities=Ce,S.extensions=Se,S.properties=M,S.renderLists=Ne,S.shadowMap=Ie,S.state=j,S.info=we}Ke();let qe=new Ks(S,A);this.xr=qe,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(e){e!==void 0&&(k=e,this.setSize(ae,oe,!1))},this.getSize=function(e){return e.set(ae,oe)},this.setSize=function(e,n,r=!0){qe.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,oe=n,t.width=Math.floor(e*k),t.height=Math.floor(n*k),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*k,oe*k).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,oe=n,k=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(D)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),j.viewport(D.copy(le).multiplyScalar(k).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),j.scissor(ne.copy(ue).multiplyScalar(k).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){j.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Le.getClearColor(),r=Le.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,A.clearBufferuiv(A.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,A.clearBufferiv(A.COLOR,0,g))}else r|=A.COLOR_BUFFER_BIT}t&&(r|=A.DEPTH_BUFFER_BIT),n&&(r|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),Le.dispose(),Ne.dispose(),Pe.dispose(),M.dispose(),Ee.dispose(),De.dispose(),Ae.dispose(),We.dispose(),Ge.dispose(),je.dispose(),qe.dispose(),qe.removeEventListener(`sessionstart`,rt),qe.removeEventListener(`sessionend`,P),it.stop()};function Ye(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function Xe(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=we.autoReset,t=Ie.enabled,n=Ie.autoUpdate,r=Ie.needsUpdate,i=Ie.type;Ke(),we.autoReset=e,Ie.enabled=t,Ie.autoUpdate=n,Ie.needsUpdate=r,Ie.type=i}function Ze(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Qe(e){let t=e.target;t.removeEventListener(`dispose`,Qe),$e(t)}function $e(e){N(e),M.remove(e)}function N(e){let t=M.get(e).programs;t!==void 0&&(t.forEach(function(e){je.releaseProgram(e)}),e.isShaderMaterial&&je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=ht(e,t,n,r,i);j.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;We.setup(i,r,s,n,c);let h,g=ze;if(c!==null&&(h=Oe.get(c),g=Be,g.setIndex(h)),i.isMesh)r.wireframe===!0?(j.setLineWidth(r.wireframeLinewidth*be()),g.setMode(A.LINES)):g.setMode(A.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),j.setLineWidth(e*be()),i.isLineSegments?g.setMode(A.LINES):i.isLineLoop?g.setMode(A.LINE_LOOP):g.setMode(A.LINE_STRIP)}else i.isPoints?g.setMode(A.POINTS):i.isSprite&&g.setMode(A.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)ft(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Oe.get(c).bytesPerElement:1,o=M.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(A,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function et(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,lt(e,t,n),e.side=0,e.needsUpdate=!0,lt(e,t,n),e.side=2):lt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),y=Pe.get(n),y.init(t),x.push(y),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),y.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];et(a,n,e),r.add(a)}else et(t,n,e),r.add(t)}}),y=x.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){M.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let tt=null;function nt(e){tt&&tt(e)}function rt(){it.stop()}function P(){it.start()}let it=new Yi;it.setAnimationLoop(nt),typeof self<`u`&&it.setContext(self),this.setAnimationLoop=function(e){tt=e,qe.setAnimationLoop(e),e===null?it.stop():it.start()},qe.addEventListener(`sessionstart`,rt),qe.addEventListener(`sessionend`,P),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(t),t=qe.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),y=Pe.get(e,x.length),y.init(t),x.push(y),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),fe.setFromProjectionMatrix(he,Je,t.reversedDepth),me=this.localClippingEnabled,pe=Fe.init(this.clippingPlanes,me),_=Ne.get(e,b.length),_.init(),b.push(_),qe.enabled===!0&&qe.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&at(e,t,-1/0,S.sortObjects)}at(e,t,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(se,ce),ye=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,ye&&Le.addToRenderList(_,e),this.info.render.frame++,pe===!0&&Fe.beginShadows();let n=y.state.shadowsArray;Ie.render(n,e,t),pe===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=_.opaque,i=_.transmissive;if(y.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];I(r,i,e,a)}ye&&Le.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];ot(_,e,r,r.viewport)}}else i.length>0&&I(r,i,e,t),ye&&Le.render(e),ot(_,e,t);E!==null&&T===0&&(Te.updateMultisampleRenderTarget(E),Te.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),We.resetDefaultState(),ee=-1,te=null,x.pop(),x.length>0?(y=x[x.length-1],pe===!0&&Fe.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,b.pop(),_=b.length>0?b[b.length-1]:null};function at(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)y.pushLight(e),e.castShadow&&y.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||fe.intersectsSprite(e)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let t=Ae.update(e),i=e.material;i.visible&&_.push(e,t,i,n,_e.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||fe.intersectsObject(e))){let t=Ae.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),_e.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,_e.z,o)}}else i.visible&&_.push(e,t,i,n,_e.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)at(i[e],t,n,r)}function ot(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;y.setupLightsView(n),pe===!0&&Fe.setGlobalState(S.clippingPlanes,n),r&&j.viewport(D.copy(r)),i.length>0&&st(i,t,n),a.length>0&&st(a,t,n),o.length>0&&st(o,t,n),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function I(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[r.id]===void 0&&(y.state.transmissionRenderTarget[r.id]=new At(1,1,{generateMipmaps:!0,type:Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`)?v:d,minFilter:u,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let a=y.state.transmissionRenderTarget[r.id],o=r.viewport||D;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget(),c=S.getActiveCubeFace(),l=S.getActiveMipmapLevel();S.setRenderTarget(a),S.getClearColor(ie),O=S.getClearAlpha(),O<1&&S.setClearColor(16777215,.5),S.clear(),ye&&Le.render(n);let f=S.toneMapping;S.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),y.setupLightsView(r),pe===!0&&Fe.setGlobalState(S.clippingPlanes,r),st(e,n,r),Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,ct(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a))}S.setRenderTarget(s,c,l),S.setClearColor(ie,O),p!==void 0&&(r.viewport=p),S.toneMapping=f}function st(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ct(o,t,n,s,l,c)}}function ct(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function lt(e,t,n){t.isScene!==!0&&(t=ve);let r=M.get(e),i=y.state.lights,a=y.state.shadowsArray,o=i.state.version,s=je.getParameters(e,i.state,a,t,n),c=je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?De:Ee).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Qe),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return mt(e,s),u}else s.uniforms=je.getUniforms(e),e.onBeforeCompile(s,S),u=je.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Fe.uniform),mt(e,s),r.needsLights=vt(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ho.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function mt(e,t){let n=M.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ht(e,t,n,r,i){t.isScene!==!0&&(t=ve),Te.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:He,c=(r.isMeshStandardMaterial?De:Ee).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=M.get(r),v=y.state.lights;if(pe===!0&&(me===!0||e!==te)){let t=e===te&&r.id===ee;Fe.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==Fe.numPlanes||_.numIntersection!==Fe.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=lt(r,t,i));let C=!1,w=!1,T=!1,D=x.getUniforms(),ne=_.uniforms;if(j.useProgram(x.program)&&(C=!0,w=!0,T=!0),r.id!==ee&&(ee=r.id,w=!0),C||te!==e){j.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(A,`projectionMatrix`,e.projectionMatrix),D.setValue(A,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(A,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&D.setValue(A,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(A,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,w=!0,T=!0)}if(i.isSkinnedMesh){D.setOptional(A,i,`bindMatrix`),D.setOptional(A,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(A,`boneTexture`,e.boneTexture,Te))}i.isBatchedMesh&&(D.setOptional(A,i,`batchingTexture`),D.setValue(A,`batchingTexture`,i._matricesTexture,Te),D.setOptional(A,i,`batchingIdTexture`),D.setValue(A,`batchingIdTexture`,i._indirectTexture,Te),D.setOptional(A,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(A,`batchingColorTexture`,i._colorsTexture,Te));let re=n.morphAttributes;if((re.position!==void 0||re.normal!==void 0||re.color!==void 0)&&Re.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,D.setValue(A,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(ne.envMap.value=c,ne.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(ne.envMapIntensity.value=t.environmentIntensity),w&&(D.setValue(A,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&gt(ne,T),a&&r.fog===!0&&Me.refreshFogUniforms(ne,a),Me.refreshMaterialUniforms(ne,r,k,oe,y.state.transmissionRenderTarget[e.id]),Ho.upload(A,dt(_),ne,Te)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ho.upload(A,dt(_),ne,Te),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(A,`center`,i.center),D.setValue(A,`modelViewMatrix`,i.modelViewMatrix),D.setValue(A,`normalMatrix`,i.normalMatrix),D.setValue(A,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ge.update(n,x),Ge.bind(n,x)}}return x}function gt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function vt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=M.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),M.get(e.texture).__webglTexture=t,M.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=M.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let yt=A.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=M.get(e);if(s.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(A.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)Te.setupRenderTarget(e);else if(s.__hasExternalTextures)Te.rebindTextures(e,M.get(e.texture).__webglTexture,M.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&M.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Te.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=M.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&Te.useMultisampledRTT(e)===!1?M.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,D.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else D.copy(le).multiplyScalar(k).floor(),ne.copy(ue).multiplyScalar(k).floor(),re=de;if(n!==0&&(i=yt),j.bindFramebuffer(A.FRAMEBUFFER,i)&&r&&j.drawBuffers(e,i),j.viewport(D),j.scissor(ne),j.setScissorTest(re),a){let r=M.get(e.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=M.get(e.textures[t]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=M.get(e.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=M.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){j.bindFramebuffer(A.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!Ce.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Ce.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+s),A.readPixels(t,n,r,i,Ue.convert(c),Ue.convert(l),a))}finally{let e=E===null?null:M.get(E).__webglFramebuffer;j.bindFramebuffer(A.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=M.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){j.bindFramebuffer(A.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!Ce.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Ce.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,d),A.bufferData(A.PIXEL_PACK_BUFFER,a.byteLength,A.STREAM_READ),e.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+s),A.readPixels(t,n,r,i,Ue.convert(l),Ue.convert(u),0);let f=E===null?null:M.get(E).__webglFramebuffer;j.bindFramebuffer(A.FRAMEBUFFER,f);let p=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await pt(A,p,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,d),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,a),A.deleteBuffer(d),A.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Te.setTexture2D(e,0),A.copyTexSubImage2D(A.TEXTURE_2D,n,0,0,o,s,i,a),j.unbindTexture()};let bt=A.createFramebuffer(),xt=A.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(ft(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ue.convert(t.format),_=Ue.convert(t.type),v;t.isData3DTexture?(Te.setTexture3D(t,0),v=A.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Te.setTexture2DArray(t,0),v=A.TEXTURE_2D_ARRAY):(Te.setTexture2D(t,0),v=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,t.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,t.unpackAlignment);let y=A.getParameter(A.UNPACK_ROW_LENGTH),b=A.getParameter(A.UNPACK_IMAGE_HEIGHT),x=A.getParameter(A.UNPACK_SKIP_PIXELS),S=A.getParameter(A.UNPACK_SKIP_ROWS),C=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,h.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,h.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,l),A.pixelStorei(A.UNPACK_SKIP_ROWS,u),A.pixelStorei(A.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=M.get(e),r=M.get(t),h=M.get(n.__renderTarget),g=M.get(r.__renderTarget);j.bindFramebuffer(A.READ_FRAMEBUFFER,h.__webglFramebuffer),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,M.get(e).__webglTexture,i,d+n),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,M.get(t).__webglTexture,a,m+n)),A.blitFramebuffer(l,u,o,s,f,p,o,s,A.DEPTH_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||M.has(e)){let n=M.get(e),r=M.get(t);j.bindFramebuffer(A.READ_FRAMEBUFFER,bt),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,xt);for(let e=0;e<c;e++)w?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,n.__webglTexture,i),T?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,r.__webglTexture,a),i===0?T?A.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):A.copyTexSubImage2D(v,a,f,p,l,u,o,s):A.blitFramebuffer(l,u,o,s,f,p,o,s,A.COLOR_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?A.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?A.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):A.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):A.texSubImage2D(A.TEXTURE_2D,a,f,p,o,s,g,_,h);A.pixelStorei(A.UNPACK_ROW_LENGTH,y),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,b),A.pixelStorei(A.UNPACK_SKIP_PIXELS,x),A.pixelStorei(A.UNPACK_SKIP_ROWS,S),A.pixelStorei(A.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&A.generateMipmap(v),j.unbindTexture()},this.initRenderTarget=function(e){M.get(e).__webglFramebuffer===void 0&&Te.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Te.setTextureCube(e,0):e.isData3DTexture?Te.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Te.setTexture2DArray(e,0):Te.setTexture2D(e,0),j.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,j.reset(),We.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}},Qs=2048,$s=class{canvas;ctx;tex;strips={};sx=1;sy=1;rowH=0;constructor(){this.canvas=typeof document<`u`?Object.assign(document.createElement(`canvas`),{width:Qs,height:Qs}):new OffscreenCanvas(Qs,Qs),this.ctx=this.canvas.getContext(`2d`,{willReadFrequently:!1}),this.tex=new fi(this.canvas),this.tex.magFilter=a,this.tex.minFilter=a,this.tex.generateMipmaps=!1,this.tex.flipY=!1,this.tex.colorSpace=``,this.ctx.fillStyle=`#fff`,this.ctx.fillRect(0,0,1,1)}place(e,t){if(this.sx+e+1>Qs&&(this.sx=1,this.sy+=this.rowH+1,this.rowH=0),this.sy+t+1>Qs)throw Error(`atlas full`);let n=[this.sx,this.sy];return this.sx+=e+1,this.rowH=Math.max(this.rowH,t),n}addPixels(e,t,n,r,i){let a=new Float32Array(r*4),o=[],s=new ImageData(t,n);for(let e=0;e<r;e++){let c=!1;for(let a=0;a<n;a++)for(let n=0;n<t;n++){let o=(a*t*r+e*t+n)*4,l=(a*t+n)*4;s.data[l]=i[o],s.data[l+1]=i[o+1],s.data[l+2]=i[o+2],s.data[l+3]=i[o+3],i[o+3]>127&&(c=!0)}let[l,u]=this.place(t,n);this.ctx.putImageData(s,l,u),a[e*4]=l/Qs,a[e*4+1]=u/Qs,a[e*4+2]=t/Qs,a[e*4+3]=n/Qs,o.push(c)}let c={name:e,cw:t,ch:n,n:r,uv:a,solid:o};return this.strips[e]=c,this.tex.needsUpdate=!0,c}addPart(e,t){let n=e.w*e.layers,r=new Uint8ClampedArray(n*e.h*4),i=(t,n,r)=>t<0||n<0||t>=e.w||n>=e.h||r<0||r>=e.layers?null:e.fn(t+.5-e.w/2,n+.5-e.h/2,r);for(let a=0;a<e.layers;a++)for(let o=0;o<e.h;o++)for(let s=0;s<e.w;s++){let c=i(s,o,a);if(!c)continue;let l=t[c];if(!l)throw Error(e.name+`: no material `+c);let u=i(s,o,a+1)?a<e.layers/3?0:1:2,d=tc(l[Math.min(u,l.length-1)]),f=(o*n+a*e.w+s)*4;r[f]=d[0],r[f+1]=d[1],r[f+2]=d[2],r[f+3]=255}return this.addPixels(e.name,e.w,e.h,e.layers,r)}get(e){let t=this.strips[e];if(!t)throw Error(`no strip `+e);return t}},ec=new Map;function tc(e){let t=ec.get(e);return t||(t=[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],ec.set(e,t)),t}var nc={},rc=`
attribute vec2 corner;
attribute vec4 aPos;   // x, y (ground), z (height), turn
attribute vec4 aUV;    // u0, v0, du, dv
attribute vec4 aMisc;  // cell w, cell h, sub-layer thickness (negative: casts no shadow), flash
attribute vec4 aCol;   // tint, dissolve
varying vec2 vUv; varying vec4 vCol; varying float vFlash; varying vec2 vTex; varying vec3 vW;
void main() {
  vec2 local = corner * aMisc.xy;
  float c = cos(aPos.w), s = sin(aPos.w);
  vec2 d = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
  vec3 world = vec3(aPos.x + d.x, aPos.z, aPos.y + d.y);
  vUv = aUV.xy + (corner + 0.5) * aUV.zw;
  vTex = (corner + 0.5) * aMisc.xy;
  vCol = aCol; vFlash = aMisc.w; vW = world;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}`,ic=`
uniform sampler2D atlas; uniform vec3 cut; uniform float cloudK; uniform float time; uniform vec3 cloudShade;
varying vec2 vUv; varying vec4 vCol; varying float vFlash; varying vec2 vTex; varying vec3 vW;
float cnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453), b = fract(sin(dot(i + vec2(1, 0), vec2(127.1, 311.7))) * 43758.5453);
  float c = fract(sin(dot(i + vec2(0, 1), vec2(127.1, 311.7))) * 43758.5453), d = fract(sin(dot(i + vec2(1, 1), vec2(127.1, 311.7))) * 43758.5453);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
float cloudAt(vec2 g, float t) { vec2 p = g * 0.0105 + vec2(t * 0.055, t * 0.022);
  float n = cnoise(p) * 0.65 + cnoise(p * 2.3 + 7.1) * 0.35; return smoothstep(0.56, 0.66, n); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec4 t = texture2D(atlas, vUv);
  if (t.a < 0.5) discard;
#ifdef CUT
  // tall things between you and the camera open up in a dithered hole, so you never lose the player under a tree
  if (vW.y > 9.0 && vW.z > cut.y - 4.0) {
    float d = length(vec2(vW.x - cut.x, (vW.z - cut.y) * 0.8 - (vW.y - 16.0) * 0.55));
    if (d < cut.z && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 1.0 + step(d, cut.z * 0.6)) discard;
  }
#endif
  if (vCol.a < 0.999 && hash(floor(vTex) + floor(vUv * 97.0)) > vCol.a) discard;
  vec3 col = t.rgb * vCol.rgb;
  if (cloudK > 0.0) col = mix(col, col * cloudShade, cloudAt(vW.xz, time) * cloudK * 0.55);
  col = mix(col, vec3(1.0), vFlash);
  gl_FragColor = vec4(col, 1.0);
}`,ac=`
attribute vec2 corner;
attribute vec4 aPos; attribute vec4 aUV; attribute vec4 aMisc; attribute vec4 aCol;
uniform vec2 sunDir;   // ground offset per unit of height, in game x/y
varying vec2 vP; varying vec2 vSmear; varying vec4 vUV; varying vec2 vSize; varying float vA;
void main() {
  if (aMisc.z < 0.0 || aCol.a < 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float sub = aMisc.z;
  vec2 smear = sunDir * sub;
  float m = length(smear) + 0.5;
  vec2 local = corner * (aMisc.xy + vec2(2.0 * m));
  float c = cos(aPos.w), s = sin(aPos.w);
  vec2 d = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
  vec2 off = sunDir * aPos.z;
  vec3 world = vec3(aPos.x + d.x + off.x, 0.02, aPos.y + d.y + off.y);
  vSmear = vec2(smear.x * c + smear.y * s, -smear.x * s + smear.y * c);
  vP = local; vUV = aUV; vSize = aMisc.xy; vA = aCol.a;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}`,oc=`
uniform sampler2D atlas;
varying vec2 vP; varying vec2 vSmear; varying vec4 vUV; varying vec2 vSize; varying float vA;
void main() {
  float hit = 0.0;
  for (int j = 0; j < 4; j++) {
    vec2 p = vP - vSmear * (float(j) / 3.0);
    vec2 q = p / vSize + 0.5;
    if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) continue;
    if (texture2D(atlas, vUV.xy + q * vUV.zw).a > 0.5) { hit = 1.0; break; }
  }
  if (hit < 0.5) discard;
  gl_FragColor = vec4(1.0);
}`;function sc(e){let t={cloudK:{value:0},time:{value:0},cloudShade:{value:new F(.7,.75,.9)}},n=new Vr({vertexShader:rc,fragmentShader:ic,uniforms:{atlas:{value:e},cut:{value:new F(0,0,0)},...t}}),r=new Vr({vertexShader:rc,fragmentShader:ic,defines:{CUT:1},uniforms:{atlas:{value:e},cut:{value:new F(0,0,0)},...t}});return{main:n,shadow:new Vr({vertexShader:ac,fragmentShader:oc,depthTest:!1,depthWrite:!1,uniforms:{atlas:{value:e},sunDir:{value:new P(.5,-.5)}}}),cut:r}}var cc=class{geo;mesh;shadowMesh;n=0;cap;pos;uv;misc;col;attrs;sub;constructor(e,t,n,r=!1){this.cap=e,this.sub=n;let i=new Ni;i.setAttribute(`corner`,new sr(new Float32Array([-.5,-.5,.5,-.5,.5,.5,-.5,.5]),2)),i.setAttribute(`position`,new sr(new Float32Array(12),3)),i.setIndex([0,2,1,0,3,2]),this.pos=new Float32Array(e*4),this.uv=new Float32Array(e*4),this.misc=new Float32Array(e*4),this.col=new Float32Array(e*4),this.attrs=[new ri(this.pos,4),new ri(this.uv,4),new ri(this.misc,4),new ri(this.col,4)],[`aPos`,`aUV`,`aMisc`,`aCol`].forEach((e,t)=>{this.attrs[t].setUsage(qe),i.setAttribute(e,this.attrs[t])}),i.instanceCount=0,this.geo=i,this.mesh=new Ar(i,r?t.cut:t.main),this.mesh.frustumCulled=!1,this.shadowMesh=new Ar(i,t.shadow),this.shadowMesh.frustumCulled=!1}begin(){this.n=0}push(e,t,n,r,i,a,o,s){if(this.n>=this.cap)return;let c=this.n++*4;this.pos[c]=n,this.pos[c+1]=r,this.pos[c+2]=i,this.pos[c+3]=a,this.uv[c]=e.uv[t*4],this.uv[c+1]=e.uv[t*4+1],this.uv[c+2]=e.uv[t*4+2],this.uv[c+3]=e.uv[t*4+3],this.misc[c]=e.cw,this.misc[c+1]=e.ch,this.misc[c+2]=s.noShadow?-1:o,this.misc[c+3]=s.flash||0;let l=s.tint;this.col[c]=l?l[0]:1,this.col[c+1]=l?l[1]:1,this.col[c+2]=l?l[2]:1,this.col[c+3]=s.alpha??1}slice(e,t,n,r,i,a,o=1,s=nc){if(!e.solid[t])return;let c=Math.max(1,Math.ceil(o*this.sub-.01)),l=o/c;for(let o=0;o<c;o++)this.push(e,t,n,r,i+o*l,a,l,s)}stack(e,t,n,r,i,a=nc,o=1){for(let s=0;s<e.n;s++)this.slice(e,s,t,n,r+s*o,i,o,a)}limb(e,t,n,r,i=nc){for(let a=0;a<r;a++){let o=(a+.5)/r;this.slice(e,0,t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o,t[2]+(n[2]-t[2])*o-.5,0,1,i)}}dot(e,t,n,r,i,a,o=nc){if(this.n>=this.cap)return;let s=this.n;this.push(e,0,t,n,r,0,1,{...o,tint:a}),this.misc[s*4]=i,this.misc[s*4+1]=i}end(){this.geo.instanceCount=this.n;for(let e of this.attrs)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}};function lc(e){let t=e>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var z=(e,t,n)=>t+(n-t)*e(),uc=(e,t,n)=>Math.floor(t+(n-t+1)*e()),dc=(e,t)=>t[Math.floor(e()*t.length)];function fc(e,t,n){let r=0;for(let e of t)r+=n(e);let i=e()*r;for(let e of t)if(i-=n(e),i<=0)return e;return t[t.length-1]}function pc(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}var mc=Math.PI*2,hc=(e,t,n)=>e<t?t:e>n?n:e;function gc(e,t){let n=(t-e)%mc;return n>Math.PI&&(n-=mc),n<-Math.PI&&(n+=mc),n}var _c={plaza:[400,290],park:[470,330],pond:[490,350],meadow:[520,360],feed:[360,300]};function vc(e,t,n,r=0){let i=Math.cos(-e.rot),a=Math.sin(-e.rot),o=t-e.x,s=n-e.y,c=(o*i-s*a)/(e.rx+r),l=(o*a+s*i)/(e.ry+r);return c*c+l*l<=1}function yc(e,t,n,r){let i=(e,i,a)=>{let o=[];for(let s=0;s<e;s++){let c=e===1?0:(s/(e-1)-.5)*i;o.push([t+Math.cos(r)*c,n+Math.sin(r)*c,a])}return o};switch(e){case`tree`:return[[t,n,4]];case`pine`:return[[t,n,3.5]];case`bench`:return i(3,16,4);case`lamp`:case`post`:case`bollard`:return[[t,n,2]];case`bin`:return[[t,n,3]];case`fountain`:return[[t,n,21]];case`kiosk`:return i(2,10,13);case`cart`:return i(2,8,6);case`truck`:return i(4,36,12);case`hedge`:return i(4,30,5);case`rock`:return[[t,n,5]];case`swing`:return i(2,14,6);case`slide`:return i(3,20,6);case`feed`:return[[t,n,18]];case`sign`:return[[t,n,1.5]];case`rack`:return i(2,12,3);default:return[]}}function bc(e,t,n){let r=lc(t^2654435769),[i,a]=_c[e],o=Math.ceil(i/4),s=Math.ceil(a/4),c={theme:e,seed:t,w:i,h:a,spawn:[i/2,a-34],lawns:[],paths:[],pond:null,plaza:null,fences:[],props:[],patches:[],grid:new Uint8Array(o*s),base:new Uint8Array(o*s),gw:o,gh:s,feed:null},l=(e,t,n)=>{if(e<16+n*.3||t<16+n*.3||e>i-16-n*.3||t>a-16-n*.3||c.pond&&vc(c.pond,e,t,n+4)||Math.hypot(e-c.spawn[0],t-c.spawn[1])<30+n)return!1;for(let r of c.props)for(let i of r.cols)if(Math.hypot(e-i[0],t-i[1])<i[2]+n)return!1;for(let r of c.patches)if(Math.hypot(e-r.x,t-r.y)<r.r+n+6)return!1;for(let r of c.fences)if(xc(r,e,t)<n+4)return!1;return!0},u=(e,t,n,r=0,i=0)=>{c.props.push({kind:e,x:t,y:n,rot:r,v:i,cols:yc(e,t,n,r)})},d=(e,t,n,o=()=>!0,s=()=>r()*mc)=>{let c=0;for(let d=0;d<t*40&&c<t;d++){let t=z(r,20,i-20),d=z(r,20,a-20);o(t,d)&&l(t,d,n)&&(u(e,t,d,s(),uc(r,0,3)),c++)}},f=(e,t)=>c.lawns.some(n=>vc(n,e,t,-6)),p=(e,t)=>!c.lawns.some(n=>vc(n,e,t,4));if(e===`plaza`)c.plaza={x:i/2,y:a/2-10,rx:70,ry:58,rot:0},u(`fountain`,i/2,a/2-10);else if(e===`feed`)c.plaza={x:i/2,y:a/2-6,rx:96,ry:84,rot:0},c.feed=[i/2,a/2-10],u(`feed`,i/2,a/2-10);else{let t=e===`park`||e===`pond`?4:5;for(let n=0;n<t;n++){let t=e===`meadow`?1.25:1;c.lawns.push({x:z(r,70,i-70),y:z(r,60,a-90),rx:z(r,42,70)*t,ry:z(r,30,52)*t,rot:z(r,-.6,.6)})}e===`pond`&&(c.pond={x:z(r,i*.35,i*.65),y:z(r,a*.3,a*.45),rx:z(r,62,80),ry:z(r,40,52),rot:z(r,-.3,.3)})}let m=e===`feed`||e===`plaza`?0:3;for(let t=0;t<m;t++){let n=[],o=i/2+z(r,-20,20),s=a-4,l=dc(r,[z(r,10,60),z(r,i-60,i-10),z(r,i*.3,i*.7)]),u=z(r,4,40);for(let e=0;e<=14;e++){let r=e/14;n.push([o+(l-o)*r+Math.sin(r*5+t*2)*26,s+(u-s)*r])}c.paths.push({pts:n,w:e===`meadow`?10:14})}if(e===`pond`){let e=dc(r,[60,i-150]),t=a-130;c.fences.push({ax:e,ay:t,bx:e+45-8,by:t},{ax:e+45+8,ay:t,bx:e+90,by:t}),c.fences.push({ax:e+90,ay:t,bx:e+90,by:t+70}),c.fences.push({ax:e,ay:t+70,bx:e+45-8,by:t+70},{ax:e+45+8,ay:t+70,bx:e+90,by:t+70}),c.fences.push({ax:e,ay:t,bx:e,by:t+70});for(let e of c.fences){let t=Math.max(2,Math.round(Math.hypot(e.bx-e.ax,e.by-e.ay)/12));for(let n=0;n<=t;n++)u(`post`,e.ax+(e.bx-e.ax)*n/t,e.ay+(e.by-e.ay)*n/t)}}if(e===`feed`){let[e,t]=c.feed;for(let n=0;n<4;n++){let r=n*mc/4+Math.PI/4;c.patches.push({x:e+Math.cos(r)*78,y:t+Math.sin(r)*64,fill:0,done:!1,ring:!0,r:13})}}else{let e=0;for(;c.patches.length<n&&e++<4e3;){let t=z(r,36,i-36),n=z(r,30,a-50);l(t,n,24)&&(c.patches.some(r=>Math.hypot(r.x-t,r.y-n)<(e<2500?95:70))||c.patches.push({x:t,y:n,fill:0,done:!1,ring:!1,r:10}))}}if(e===`plaza`){for(let e=0;e<6;e++){let t=e*mc/6+.25;u(`bench`,i/2+Math.cos(t)*44,a/2-10+Math.sin(t)*36,t+Math.PI/2)}for(let e=0;e<4;e++)for(let t=0;t<3;t++){let n=50+e*(i-100)/3,r=40+t*(a-100)/2;l(n,r,6)&&u(`lamp`,n,r)}d(`tree`,7,16),d(`kiosk`,1,22,p,()=>dc(r,[0,Math.PI/2])),d(`bin`,5,8),d(`rack`,2,12,p,()=>dc(r,[0,Math.PI/2])),d(`bollard`,8,6)}else if(e===`park`)d(`tree`,14,14,f),d(`pine`,4,12,f),d(`flowers`,8,8,f),d(`truck`,1,24,p,()=>dc(r,[0,Math.PI])),d(`cart`,1,16,p),d(`bench`,7,10,p),d(`lamp`,7,10,p),d(`bin`,4,8,p),d(`sign`,4,6,(e,t)=>c.lawns.some(n=>vc(n,e,t,2)&&!vc(n,e,t,-6))),d(`swing`,1,22,p,()=>dc(r,[0,Math.PI/2])),d(`slide`,1,20,p);else if(e===`pond`){let e=c.pond;for(let t=0;t<5;t++){let t=r()*mc;u(`duck`,e.x+Math.cos(t)*e.rx*.55,e.y+Math.sin(t)*e.ry*.5,r()*mc)}for(let t=0;t<9;t++){let t=r()*mc;u(`reeds`,e.x+Math.cos(t)*(e.rx+2),e.y+Math.sin(t)*(e.ry+2),r()*mc,uc(r,0,3))}d(`tree`,16,14,f),d(`pine`,5,12),d(`bench`,6,10,p),d(`lamp`,6,10,p),d(`flowers`,6,8,f),d(`rock`,4,8),d(`cart`,1,16,p)}else if(e===`meadow`)d(`tree`,9,16),d(`rock`,9,10),d(`flowers`,18,6),d(`pine`,6,14),d(`bench`,3,10),d(`sign`,2,6);else{for(let e=0;e<8;e++){let t=e*mc/8,n=i/2+Math.cos(t)*128,r=a/2-10+Math.sin(t)*104;l(n,r,6)&&u(`lamp`,n,r)}d(`bench`,4,12),d(`bin`,4,8),d(`bollard`,10,6)}c.props=c.props.filter(e=>!c.patches.some(t=>e.cols.some(e=>Math.hypot(t.x-e[0],t.y-e[1])<e[2]+4.5+3)));for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=(t+.5)*4,r=(e+.5)*4,i=c.lawns.some(e=>vc(e,n,r));c.pond&&vc(c.pond,n,r,3)&&(i=!1),i&&(c.grid[e*o+t]=255,c.base[e*o+t]=1)}return c}function xc(e,t,n){let r=e.bx-e.ax,i=e.by-e.ay,a=r*r+i*i||1,o=Math.max(0,Math.min(1,((t-e.ax)*r+(n-e.ay)*i)/a));return Math.hypot(t-(e.ax+r*o),n-(e.ay+i*o))}function Sc(e,t,n,r){if(t<r||n<r||t>e.w-r||n>e.h-r||e.pond&&vc(e.pond,t,n,r-2))return!0;for(let i of e.props)for(let e of i.cols)if(Math.hypot(t-e[0],n-e[1])<e[2]+r)return!0;for(let i of e.fences)if(xc(i,t,n)<r+1)return!0;return!1}function Cc(e,t,n){let r=Math.floor(t/4),i=Math.floor(n/4);return r<0||i<0||r>=e.gw||i>=e.gh?!1:e.grid[i*e.gw+r]>128}function wc(e,t,n){let r=n*Math.PI/180,i=t*Math.cos(r),a=t*Math.sin(r),o=e+.3963377774*i+.2158037573*a,s=e-.1055613458*i-.0638541728*a,c=e-.0894841775*i-1.291485548*a,l=o**3,u=s**3,d=c**3;return[4.0767416621*l-3.3077115913*u+.2309699292*d,-1.2684380046*l+2.6097574011*u-.3413193965*d,-.0041960863*l-.7034186147*u+1.707614701*d].map(e=>{let t=Math.max(0,Math.min(1,e));return Math.round(255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055))})}var Tc=e=>`#`+e.map(e=>e.toString(16).padStart(2,`0`)).join(``),B=(e,t,n)=>Tc(wc(e,t,n)),V=(e,t,n)=>wc(e,t,n).map(e=>e/255);function Ec(e,t,n){let r=(t-e+540)%360-180;return e+Math.sign(r)*Math.min(Math.abs(r),n)}function H(e,t,n,r=1){return[B(e-.13*r,t*.85,Ec(n,285,18*r)),B(e,t,n),B(Math.min(.97,e+.1*r),t*.9,Ec(n,95,12*r))]}function Dc(e,t,n=0){let r=Math.imul(e*374761393+t*668265263+n*1274126177,1);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}function Oc(e,t){let n=e.w+220,r=e.h+220,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`),o=a.createImageData(n,r),s=o.data,c=tc(t.ground.a),l=tc(t.ground.b),u=tc(t.ground.c),d=tc(t.ground.d),f=(e,t,r,i=255)=>{let a=(t*n+e)*4;s[a]=r[0],s[a+1]=r[1],s[a+2]=r[2],s[a+3]=i},p=e.theme,m=p===`plaza`||p===`feed`?{a:tc(p===`feed`?B(.28,.02,270):B(.42,.012,260)),b:tc(p===`feed`?B(.25,.02,270):B(.39,.012,260)),line:tc(p===`feed`?B(.7,.05,90):B(.9,.04,95))}:{a:tc(B(.36,.07,150)),b:tc(B(.31,.065,155)),line:tc(B(.42,.08,140))},h=tc(p===`feed`?B(.4,.02,270):B(.68,.012,80)),g=(t,n)=>{let r=1e9,i=0;for(let a of e.paths)for(let e=0;e<a.pts.length-1;e++){let[o,s]=a.pts[e],[c,l]=a.pts[e+1],u=c-o,d=l-s,f=u*u+d*d,p=Math.max(0,Math.min(1,((t-o)*u+(n-s)*d)/f)),m=Math.hypot(t-o-u*p,n-s-d*p)-a.w/2;m<r&&(r=m,i=a.w)}return i?r:1e9},_=e.props.filter(e=>e.kind===`tree`||e.kind===`pine`);for(let t=0;t<r;t++)for(let r=0;r<n;r++){let n=r-110,i=t-110,a=Dc(r,t);if(n<0||i<0||n>=e.w||i>=e.h){let o=Math.min(Math.abs(n<0?n:n-e.w+1),Math.abs(i<0?i:i-e.h+1)),s=n>=0&&n<e.w,c=i>=0&&i<e.h,l=s||c?o:Math.max(-n,n-e.w,-i,i-e.h);if(l<4){f(r,t,h);continue}if(p===`plaza`||p===`feed`){let o=a<.18?m.b:m.a;i>e.h&&Math.abs(i-e.h-34)<1&&Math.floor(n/10)%2==0&&(o=m.line),i>e.h+6&&i<e.h+60&&Math.abs(n-e.spawn[0])<22&&Math.floor((n-e.spawn[0]+22)/4)%2==0&&i<e.h+26&&(o=m.line),f(r,t,o)}else{let e=Dc(r>>1,t>>1,3);f(r,t,l<18?e<.4?m.line:e<.8?m.a:m.b:e<.5?m.b:m.a)}continue}if(e.pond&&vc(e.pond,n,i)){f(r,t,[40,80,120],0);continue}let o=c;if(p===`plaza`||p===`feed`){let t=p===`feed`?10:12,r=Math.floor(i/t)%2?t/2:0,a=Math.floor((n+r)/t),s=Math.floor(i/t),f=(n+r)%t,m=i%t,h=Dc(a,s,1);if(o=f===0||m===0?u:h<.42?l:h>.94?d:c,p===`feed`&&(f===0||m===0)&&Dc(a,s,2)<.12&&(o=d),e.plaza&&vc(e.plaza,n,i)){let t=Math.hypot((n-e.plaza.x)/e.plaza.rx,(i-e.plaza.y)/e.plaza.ry),r=Math.floor(t*18),a=Math.atan2(i-e.plaza.y,n-e.plaza.x),s=Math.floor((a+Math.PI)*(6+r*2.2)/(Math.PI*2));o=t*18%1<.13?u:Dc(s,r,4)<.5?l:c,r===17&&(o=p===`feed`?d:u)}}else{let s=g(n,i);if(p===`meadow`){let e=Dc(r,t>>1,5);o=e<.22?l:e>.93?d:e>.86?u:c,s<0?o=tc(a<.25?B(.6,.05,65):B(.66,.05,68)):s<1.5&&(o=u)}else o=a<.16?l:a>.95?u:c,s<0?o=a<.2?u:a<.6?d:l:s<1.2&&(o=u);e.pond&&vc(e.pond,n,i,5)&&(o=a<.3?tc(B(.7,.04,80)):a<.36?u:tc(B(.78,.035,85)));let f=Math.floor(n/4),m=Math.floor(i/4);e.base[m*e.gw+f]&&(o=tc(a<.4?B(.46,.05,55):B(.5,.05,58)))}if(p===`plaza`)for(let e of _)Math.abs(n-e.x)<7&&Math.abs(i-e.y)<7&&(o=Math.abs(n-e.x)<6&&Math.abs(i-e.y)<6?Math.floor(n-e.x+7)%3==0?u:tc(B(.35,.02,260)):u);f(r,t,o)}return a.putImageData(o,0,0),i}var kc=`
varying vec2 vG;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vG = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,Ac=`
uniform sampler2D tBase; uniform sampler2D tGrass; uniform sampler2D tShadow;
uniform vec2 parkSize; uniform vec2 gridSpan; uniform float margin; uniform vec2 resolution; uniform float time;
uniform vec3 g0; uniform vec3 g1; uniform vec3 g2; uniform vec3 g3;
uniform vec3 shade; uniform float shadowK; uniform vec4 pond; uniform float pondRot; uniform float hasPond;
uniform vec3 waterDeep; uniform vec3 waterShallow; uniform vec3 waterFoam; uniform float cloudK;
varying vec2 vG;
float cnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453), b = fract(sin(dot(i + vec2(1, 0), vec2(127.1, 311.7))) * 43758.5453);
  float c = fract(sin(dot(i + vec2(0, 1), vec2(127.1, 311.7))) * 43758.5453), d = fract(sin(dot(i + vec2(1, 1), vec2(127.1, 311.7))) * 43758.5453);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
float cloudAt(vec2 g, float t) { vec2 p = g * 0.0105 + vec2(t * 0.055, t * 0.022);
  float n = cnoise(p) * 0.65 + cnoise(p * 2.3 + 7.1) * 0.35; return smoothstep(0.56, 0.66, n); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
void main() {
  vec2 g = floor(vG) + 0.5;
  vec2 tsz = parkSize + 2.0 * margin;
  vec4 base = texture2D(tBase, (g + margin) / tsz);
  vec3 col = base.rgb;
  if (base.a < 0.5 && hasPond > 0.5) {
    vec2 d = g - pond.xy; float c = cos(-pondRot), s = sin(-pondRot);
    vec2 q = vec2(d.x * c - d.y * s, d.x * s + d.y * c) / pond.zw;
    float e = length(q);
    col = mix(waterDeep, waterShallow, smoothstep(0.35, 0.95, e));
    float w = sin(g.x * 0.31 + time * 1.1 + sin(g.y * 0.17 + time * 0.7) * 2.2) + sin(g.y * 0.43 - time * 0.9);
    if (w > 1.55 && hash(floor(g / vec2(3.0, 1.0)) + floor(time * 2.0)) > 0.4) col = mix(col, waterFoam, 0.55);
    if (e > 0.93 && hash(g + floor(time * 3.0)) > 0.55) col = waterFoam;
  } else if (vG.x >= 0.0 && vG.y >= 0.0 && vG.x < parkSize.x && vG.y < parkSize.y) {
    float lvl = texture2D(tGrass, g / gridSpan).r;
    float edge = 0.5 + (hash(g) - 0.5) * 0.34;
    if (lvl > edge) {
      float tone = hash(floor(g / vec2(1.0, 2.0)) + 3.1);
      vec3 gc = tone < 0.28 ? g0 : tone < 0.8 ? g1 : g2;
      float clump = vnoise(g * 0.09);
      gc = mix(gc, g0, smoothstep(0.6, 0.85, clump) * 0.55);
      gc = mix(gc, g2, smoothstep(0.72, 0.95, vnoise(g * 0.05 + 9.0)) * 0.35);
      if (lvl < edge + 0.1) gc = g0;
      if (hash(g + 7.0) < 0.007) gc = g3;
      col = gc;
    }
  }
  float sh = texture2D(tShadow, gl_FragCoord.xy / resolution).r;
  sh = max(sh, cloudAt(g, time) * cloudK);
  col = mix(col, col * shade * 1.55, sh * shadowK);
  gl_FragColor = vec4(col, 1.0);
}`,jc=class{mesh;mat;base;grass;park;grassData;constructor(e,t,n){this.park=e;let r=Oc(e,t);this.base=new fi(r),this.base.magFilter=a,this.base.minFilter=a,this.base.generateMipmaps=!1,this.base.flipY=!1,this.base.colorSpace=``,this.grassData=new Uint8Array(e.gw*e.gh*4),this.grass=new ni(this.grassData,e.gw,e.gh,E),this.grass.magFilter=c,this.grass.minFilter=c,this.grass.flipY=!1,this.syncGrass();let i=e=>{let t=tc(e);return new F(t[0]/255,t[1]/255,t[2]/255)},o=e.pond;this.mat=new Vr({vertexShader:kc,fragmentShader:Ac,uniforms:{tBase:{value:this.base},tGrass:{value:this.grass},tShadow:{value:n},parkSize:{value:new P(e.w,e.h)},gridSpan:{value:new P(e.gw*4,e.gh*4)},margin:{value:110},resolution:{value:new P(1,1)},time:{value:0},g0:{value:i(t.grass[0])},g1:{value:i(t.grass[1])},g2:{value:i(t.grass[2])},g3:{value:i(t.grass[3])},shade:{value:new F(...t.shade)},shadowK:{value:t.shadow},pond:{value:new Ot(o?.x||0,o?.y||0,o?.rx||1,o?.ry||1)},pondRot:{value:o?.rot||0},hasPond:{value:+!!o},cloudK:{value:t.clouds},waterDeep:{value:i(B(.48,.08,228))},waterShallow:{value:i(B(.64,.08,210))},waterFoam:{value:i(B(.9,.03,200))}}});let s=new hi(e.w+220,e.h+220);s.rotateX(-Math.PI/2),this.mesh=new Ar(s,this.mat),this.mesh.position.set(e.w/2,0,e.h/2)}syncGrass(){let e=this.park.grid,t=this.grassData;for(let n=0;n<e.length;n++)t[n*4]=e[n],t[n*4+3]=255;this.grass.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.base.dispose(),this.grass.dispose()}},Mc=42*Math.PI/180,Nc=`
attribute vec2 corner; attribute vec4 aPos; attribute vec4 aSize; attribute vec4 aParam; attribute vec4 aCol;
varying vec2 vP; varying vec4 vParam; varying vec4 vCol; varying float vType; varying vec2 vSize;
void main() {
  vec2 local = corner * aSize.xy;
  float c = cos(aPos.z), s = sin(aPos.z);
  vec2 d = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
  vP = local; vParam = aParam; vCol = aCol; vType = aPos.w; vSize = aSize.xy;
  gl_Position = projectionMatrix * viewMatrix * vec4(aPos.x + d.x, 0.05 + aSize.z, aPos.y + d.y, 1.0);
}`,Pc=`
uniform float time;
varying vec2 vP; varying vec4 vParam; varying vec4 vCol; varying float vType; varying vec2 vSize;
const float PI = 3.14159265;
void main() {
  vec2 p = floor(vP + vSize * 0.5) + 0.5 - vSize * 0.5;   // snap to art pixels
  float a = 0.0;
  int t = int(vType + 0.5);
  if (t == 0) {            // ring: radius, thickness, progress (arc from the top), dashes
    float r = length(p);
    if (r <= vParam.x && r >= vParam.x - vParam.y) {
      float ang = atan(p.x, -p.y) / (2.0 * PI) + 0.5;
      a = ang <= vParam.z ? 1.0 : 0.0;
      if (vParam.w > 0.0 && fract(ang * vParam.w + time * 0.25) > 0.55) a = 0.0;
    }
  } else if (t == 1) {     // line forward: length, width, dash length, travel
    if (p.x >= -vSize.x * 0.5 && abs(p.y) <= vParam.y * 0.5) {
      float x = p.x + vSize.x * 0.5;
      a = vParam.z > 0.0 ? step(fract((x - vParam.w) / vParam.z), 0.55) : 1.0;
    }
  } else if (t == 2) {     // cone: range, half angle, strength
    float r = length(p), ang = abs(atan(p.y, p.x));
    if (r < vParam.x && ang < vParam.y) {
      float edge = (ang > vParam.y - 0.06 || r > vParam.x - 1.5) ? 1.0 : 0.0;
      a = mix(0.16 * (1.0 - r / vParam.x), 0.7, edge) * vParam.z;
    }
  } else {                 // soft disc
    float r = length(p) / (vSize.x * 0.5);
    a = clamp(1.0 - r, 0.0, 1.0); a = a * a;
  }
  if (a <= 0.001) discard;
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,Fc=class{geo;mesh;n=0;cap;pos;size;param;col;attrs;mat;constructor(e,t){this.cap=e;let n=new Ni;n.setAttribute(`corner`,new sr(new Float32Array([-.5,-.5,.5,-.5,.5,.5,-.5,.5]),2)),n.setAttribute(`position`,new sr(new Float32Array(12),3)),n.setIndex([0,2,1,0,3,2]),this.pos=new Float32Array(e*4),this.size=new Float32Array(e*4),this.param=new Float32Array(e*4),this.col=new Float32Array(e*4),this.attrs=[this.pos,this.size,this.param,this.col].map(e=>new ri(e,4).setUsage(qe)),[`aPos`,`aSize`,`aParam`,`aCol`].forEach((e,t)=>n.setAttribute(e,this.attrs[t])),this.geo=n,this.mat=new Vr({vertexShader:Nc,fragmentShader:Pc,transparent:!0,depthWrite:!1,blending:t?2:1,uniforms:{time:{value:0}}}),this.mesh=new Ar(n,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t?2:1}begin(){this.n=0}add(e,t,n,r,i,a,o,s,c=0){if(this.n>=this.cap)return;let l=this.n++*4;this.pos.set([t,n,r,e],l),this.size.set([i,a,c,0],l),this.param.set(o,l),this.col.set(s,l)}ring(e,t,n,r,i,a,o=0){this.add(0,e,t,0,n*2+2,n*2+2,[n,r,i,o],a)}line(e,t,n,r,i,a,o=0,s=0){this.add(1,e+Math.cos(n)*r/2,t+Math.sin(n)*r/2,n,r,i+2,[r,i,o,s],a)}cone(e,t,n,r,i,a,o){this.add(2,e,t,n,r*2+2,r*2+2,[r,i,a,0],o)}disc(e,t,n,r,i=0){this.add(3,e,t,0,n*2,n*2,[0,0,0,0],r,i)}end(){this.geo.instanceCount=this.n;for(let e of this.attrs)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}},Ic=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Lc=`
uniform sampler2D tScene; uniform vec2 rtSize; uniform vec2 player; uniform float look; uniform float time;
uniform vec3 light; uniform vec3 lift; uniform float sat; uniform float night; uniform vec3 sky;
uniform float hurt; uniform float white; uniform float fomo; uniform float dead; uniform float meeting;
uniform vec3 beacons[8]; uniform vec3 beaconCol;
uniform sampler2D tFx; uniform sampler2D tFxL; uniform vec2 fxSize; uniform vec3 phone; uniform vec2 phoneC;
varying vec2 vUv;
float bayer(vec2 p) { vec2 q = mod(p, 4.0); int i = int(q.x) + int(q.y) * 4;
  float m[16]; m[0]=0.;m[1]=8.;m[2]=2.;m[3]=10.;m[4]=12.;m[5]=4.;m[6]=14.;m[7]=6.;m[8]=3.;m[9]=11.;m[10]=1.;m[11]=9.;m[12]=15.;m[13]=7.;m[14]=13.;m[15]=5.;
  for (int k = 0; k < 16; k++) if (k == i) return (m[k] + 0.5) / 16.0; return 0.5; }
void main() {
  vec2 px = floor(vUv * rtSize) + 0.5;
  vec3 c = texture2D(tScene, px / rtSize).rgb;
  c = c * light + lift;
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, sat);
  // head down, you see the world through your phone: a phone-shaped window round you, its bezel, and outside it the
  // park gone cold, dark and grey. Looking up, the phone grows past the edges of the screen and is gone.
  vec2 q = px - phoneC;
  float d = length((px - player) * vec2(1.0, 1.12)) / rtSize.y;
  float grow = 1.0 + look * look * 2.6;
  vec2 hb = phone.xy * grow; float rad = phone.z * grow;
  vec2 dq = abs(q) - hb + rad;
  float sd = length(max(dq, 0.0)) + min(max(dq.x, dq.y), 0.0) - rad;   // < 0 inside the screen
  float bez = phone.z * 0.55;
  float t = step(0.0, sd);
  vec3 cold = vec3(l) * vec3(0.42, 0.56, 0.78) * 0.58 + vec3(0.02, 0.035, 0.07);
  float fade = 1.0 - smoothstep(0.15, 0.7, look);
  c = mix(c, cold, t * (1.0 - smoothstep(0.0, 0.75, look)) * 0.9);
  if (sd > 0.0 && sd < bez) {
    // the phone body: dark, with a light rim on its outer edge and an inner shadow
    vec3 body = vec3(0.09, 0.1, 0.13) + vec3(0.06) * smoothstep(bez - 1.5, bez, sd) + vec3(0.04, 0.05, 0.07) * step(sd, 1.0);
    c = mix(c, body, fade);
  }
  // the island at the top of the screen, and the glass catching the light
  vec2 iq = q - vec2(0.0, hb.y - phone.z * 0.95);
  vec2 idq = abs(iq) - vec2(phone.x * 0.2, phone.z * 0.28) + phone.z * 0.28;
  if (length(max(idq, 0.0)) + min(max(idq.x, idq.y), 0.0) - phone.z * 0.28 < 0.0 && sd < 0.0) c = mix(c, vec3(0.03, 0.035, 0.05), fade);
  float glass = smoothstep(0.6, 1.0, (q.x / hb.x - q.y / hb.y) * 0.5 + 0.5);
  if (sd < 0.0) c = mix(c, c * vec3(0.9, 0.97, 1.08) + vec3(0.02, 0.04, 0.06) * glass, fade * 0.8);
  // grass still calls through the tunnel: a soft green pulse where each untouched patch is
  for (int i = 0; i < 8; i++) {
    vec3 b = beacons[i]; if (b.z <= 0.0) continue;
    float bd = length((px - b.xy) * vec2(1.0, 1.25)) / rtSize.y;
    c += beaconCol * exp(-bd * bd * 900.0) * b.z * t * (1.0 - look) * (0.75 + 0.25 * sin(time * 3.0 + float(i)));
  }
  // the phone's light in your face, and the warmth of being outside
  float pg = exp(-d * d * 110.0) * (1.0 - look);
  c += vec3(0.16, 0.46, 0.62) * pg * (0.3 + 0.25 * night);
  c = mix(c, c * vec3(1.07, 1.02, 0.93), look * 0.55 * (1.0 - night));
  // FOMO creeping in at the edges as the meter fills (while looking up)
  float edge = smoothstep(0.42, 0.75, length(vUv - 0.5));
  c = mix(c, c * vec3(0.55, 0.72, 1.0), edge * smoothstep(0.55, 1.0, fomo) * look * 0.8);
  c = mix(c, vec3(0.42, 0.28, 0.72), edge * meeting * 0.35);
  c *= 1.0 - edge * 0.22;
  // pixel effects, at art-pixel density, over everything in the world
  vec2 fi = floor(vec2(px.x - 0.5, rtSize.y - px.y - 0.5) / 2.0);
  vec4 fc = texture2D(tFx, (fi + 0.5) / fxSize); vec3 fl = texture2D(tFxL, (fi + 0.5) / fxSize).rgb;
  c = mix(c, fc.rgb, fc.a) + fl;
  c = mix(c, vec3(0.86, 0.16, 0.13), hurt * 0.38);
  c = mix(c, vec3(1.0), white);
  c = mix(c, vec3(l) * 0.35, dead);
  gl_FragColor = vec4(c, 1.0);
}`,Rc=class{renderer;camera;scene=new ti;shadowScene=new ti;rt;shadowRT;post;postScene=new ti;postCam=new Hr;atlas=new $s;mats;statics;dyn;decals=new Fc(600,!1);glows=new Fc(200,!0);ground=null;sub;rtW=0;rtH=0;U=1;cssW=0;cssH=0;calm=!1;cx=0;cy=0;constructor(e){this.renderer=new Zs({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1}),this.renderer.outputColorSpace=He,this.renderer.autoClear=!0,this.camera=new Mi(-1,1,1,-1,1,4e3),this.mats=sc(this.atlas.tex),this.sub=Math.max(1,Math.ceil(2*Math.cos(Mc)-.05)),this.statics=new cc(6e4,this.mats,this.sub,!0),this.dyn=new cc(2e4,this.mats,this.sub),this.scene.add(this.statics.mesh,this.dyn.mesh,this.decals.mesh,this.glows.mesh),this.shadowScene.add(this.statics.shadowMesh,this.dyn.shadowMesh),this.post=new Vr({vertexShader:Ic,fragmentShader:Lc,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:null},rtSize:{value:new P},player:{value:new P},look:{value:0},time:{value:0},light:{value:new F(1,1,1)},lift:{value:new F},sat:{value:1},night:{value:0},sky:{value:new F},hurt:{value:0},white:{value:0},fomo:{value:0},dead:{value:0},meeting:{value:0},tFx:{value:null},tFxL:{value:null},fxSize:{value:new P(1,1)},phone:{value:new F(60,120,14)},phoneC:{value:new P},beacons:{value:Array.from({length:8},()=>new F)},beaconCol:{value:new F(.35,.75,.2)}}});let t=new Ar(new hi(2,2),this.post);t.frustumCulled=!1,this.postScene.add(t)}resize(e,t,n){this.cssW=e,this.cssH=t;let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));this.renderer.setPixelRatio(1),this.renderer.setSize(r,i,!1);let o=e>t?this.calm?200:255:this.calm?122:150;this.U=Math.max(1,Math.round(r/(o*2))),this.rtW=Math.ceil(r/this.U),this.rtH=Math.ceil(i/this.U);let s={magFilter:a,minFilter:a,generateMipmaps:!1,depthBuffer:!0};this.rt?.dispose(),this.shadowRT?.dispose(),this.rt=new At(this.rtW,this.rtH,s),this.shadowRT=new At(this.rtW,this.rtH,{...s,depthBuffer:!1}),this.post.uniforms.tScene.value=this.rt.texture,this.post.uniforms.rtSize.value.set(this.rtW,this.rtH),this.ground&&(this.ground.mat.uniforms.tShadow.value=this.shadowRT.texture,this.ground.mat.uniforms.resolution.value.set(this.rtW,this.rtH));let c=this.rtW/2/2,l=this.rtH/2/2;Object.assign(this.camera,{left:-c,right:c,top:l,bottom:-l}),this.camera.updateProjectionMatrix()}get viewArt(){return{w:this.rtW/2/this.zoom,h:this.rtH/2/Math.sin(Mc)/this.zoom}}setPark(e,t){this.ground&&(this.scene.remove(this.ground.mesh),this.ground.dispose()),this.ground=new jc(e,t,this.shadowRT.texture),this.ground.mat.uniforms.resolution.value.set(this.rtW,this.rtH),this.scene.add(this.ground.mesh),this.scene.background=new $n(...t.sky),this.post.uniforms.light.value.set(...t.light),this.post.uniforms.lift.value.set(...t.lift),this.post.uniforms.sat.value=t.sat,this.post.uniforms.night.value=t.night,this.mats.main.uniforms.cloudK.value=t.clouds,this.mats.main.uniforms.cloudShade.value.set(t.shade[0]*1.55,t.shade[1]*1.55,t.shade[2]*1.55)}zoom=1;aim(e,t,n=1){Math.abs(n-this.camera.zoom)>1e-4&&(this.camera.zoom=n,this.camera.updateProjectionMatrix()),this.zoom=n;let r=2*n,i=Math.round(e*r)/r,a=r*Math.sin(Mc),o=Math.round(t*a)/a;this.cx=i,this.cy=o;let s=1500;this.camera.position.set(i,Math.sin(Mc)*s,o+Math.cos(Mc)*s),this.camera.lookAt(i,0,o),this.camera.updateMatrixWorld()}toRT(e,t,n){let r=new F(e,n,t).project(this.camera);return[(r.x*.5+.5)*this.rtW,(r.y*.5+.5)*this.rtH]}toScreen(e,t,n){let r=new F(e,n,t).project(this.camera);return[(r.x*.5+.5)*this.cssW,(1-(r.y*.5+.5))*this.cssH]}setSun(e,t){let n=Math.min(2.6,1/Math.tan(Math.max(6,t)*Math.PI/180));this.mats.shadow.uniforms.sunDir.value.set(-Math.cos(e)*n,-Math.sin(e)*n)}render(e){let t=this.renderer;this.decals.mat.uniforms.time.value=e,this.post.uniforms.time.value=e,this.ground&&(this.ground.mat.uniforms.time.value=e),this.mats.main.uniforms.time.value=e,t.setRenderTarget(this.shadowRT),t.setClearColor(0,1),t.clear(),t.render(this.shadowScene,this.camera),t.setRenderTarget(this.rt),t.render(this.scene,this.camera),t.setRenderTarget(null),t.render(this.postScene,this.postCam)}},zc={hood:H(.62,.12,48),hoodDark:H(.52,.11,42),cuff:H(.55,.1,44),string:H(.92,.015,80,.4),jeans:H(.45,.08,262),skin:H(.74,.07,55),skinLit:H(.76,.06,215,.6),hair:H(.3,.035,40,.8),eye:[`#141016`,`#1c161e`,`#261e28`],mouth:H(.5,.09,25,.5),shoe:H(.93,.01,90,.5),sole:H(.6,.02,60,.5),lace:H(.6,.12,25,.5),phone:H(.27,.02,265,.6),screen:[B(.82,.12,215),B(.88,.11,210),B(.95,.07,205)],npcTeal:H(.6,.08,190),npcLilac:H(.72,.07,300),npcMustard:H(.74,.11,85),npcRed:H(.55,.13,20),npcBlack:H(.3,.02,270),hairBlond:H(.8,.09,85,.6),hairGrey:H(.78,.01,260,.5),skin2:H(.55,.07,50),skin3:H(.66,.07,45),skinLit2:H(.58,.05,215,.6),dog:H(.68,.085,62),dogWhite:H(.92,.015,80,.5),dogDark:H(.36,.04,45),nose:H(.22,.02,30,.5),collar:H(.58,.16,25,.6),tongue:H(.68,.13,10,.5),red:H(.6,.18,27),blue:H(.6,.14,252),pink:H(.68,.14,350),yellow:H(.86,.15,98),flame:H(.7,.17,52),flameTip:H(.9,.14,95,.5),violet:H(.56,.15,302),paper:H(.94,.012,90,.5),ink:H(.26,.02,270,.5),badge:H(.6,.2,27,.6),white:H(.97,.01,90,.3),feet:H(.3,.02,270,.6),grass:H(.62,.14,132),lush:H(.7,.17,128),lush2:H(.6,.15,138),soil:H(.42,.05,55),petalW:H(.95,.02,95,.4),petalY:H(.88,.15,95,.5),petalP:H(.76,.1,340,.5),petalB:H(.7,.1,255,.5),leaf:H(.55,.12,138),leaf2:H(.6,.13,128),leafDark:H(.45,.1,148),trunk:H(.42,.05,50),pine:H(.47,.08,165),reed:H(.6,.09,105),hedge:H(.5,.1,145),stone:H(.76,.018,75),stoneDark:H(.64,.02,70),wood:H(.58,.08,55),iron:H(.36,.02,262),ironGreen:H(.42,.05,165),water:H(.66,.08,215),lamp:[B(.88,.09,85),B(.93,.08,90),B(.98,.05,95)],canvasA:H(.92,.02,85,.5),canvasB:H(.62,.15,30),teal:H(.7,.07,185),cream:H(.9,.03,85),glass:H(.5,.05,230),tire:H(.25,.01,270,.5),pinkCart:H(.82,.07,355),rock:H(.62,.015,260),duck:H(.93,.01,90,.4),bill:H(.72,.15,60,.5),duckHead:H(.45,.1,160,.6),plastic:H(.66,.15,30),plastic2:H(.7,.12,240),feedGlass:H(.3,.05,260),feedLit:[B(.75,.12,215),B(.85,.1,210),B(.95,.06,205)],feedHot:H(.65,.2,27),sign:H(.9,.02,85,.5),signRed:H(.58,.17,27,.6),pigeon:H(.62,.02,265),pigeonNeck:H(.55,.06,170,.6)},Bc={plaza:{sky:V(.3,.03,250),light:V(.99,.03,75),shade:V(.5,.07,265),shadow:.5,lift:V(.06,.02,265),sat:1,night:0,ground:{a:B(.77,.016,75),b:B(.73,.018,72),c:B(.64,.02,65),d:B(.7,.035,55)},dry:!1,grass:[B(.5,.12,142),B(.62,.14,132),B(.72,.14,124),B(.95,.03,95)],clouds:.45},park:{sky:V(.3,.03,240),light:V(1,.012,95),shade:V(.52,.06,255),shadow:.45,lift:V(.05,.015,250),sat:1.06,night:0,ground:{a:B(.8,.02,80),b:B(.76,.024,78),c:B(.68,.03,70),d:B(.74,.05,75)},dry:!1,grass:[B(.5,.12,145),B(.63,.15,134),B(.74,.15,125),B(.94,.06,95)],clouds:.55},pond:{sky:V(.3,.035,230),light:V(.99,.045,85),shade:V(.48,.07,270),shadow:.5,lift:V(.06,.02,270),sat:1.04,night:0,ground:{a:B(.76,.035,78),b:B(.72,.038,75),c:B(.63,.04,65),d:B(.7,.05,70)},dry:!1,grass:[B(.48,.11,148),B(.61,.14,136),B(.71,.14,126),B(.9,.1,340)],clouds:.5},meadow:{sky:V(.32,.06,35),light:V(.97,.09,65),shade:V(.45,.09,290),shadow:.55,lift:V(.08,.035,300),sat:1.08,night:0,ground:{a:B(.78,.08,88),b:B(.73,.085,82),c:B(.64,.07,70),d:B(.82,.09,95)},dry:!0,grass:[B(.5,.12,140),B(.62,.15,128),B(.74,.16,115),B(.9,.15,95)],clouds:.3},feed:{sky:V(.14,.04,270),light:V(.62,.06,255),shade:V(.2,.06,285),shadow:.35,lift:V(.08,.04,280),sat:.95,night:1,ground:{a:B(.5,.02,265),b:B(.46,.022,268),c:B(.36,.03,270),d:B(.56,.06,215)},dry:!1,grass:[B(.42,.1,150),B(.55,.13,138),B(.67,.14,128),B(.9,.08,210)],clouds:0}},U=(e,t,n,r)=>e*e/(n*n)+t*t/(r*r)<=1,Vc=(e,t,n,r=0)=>{let i=Math.imul((Math.floor(e)+97)*374761393+(Math.floor(t)+31)*668265263+(Math.floor(n)+7)*2147483647+r*1274126177,1);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},W=(e,t,n,r,i)=>({name:e,w:t,h:n,layers:r,fn:i});function Hc(e){return(t,n,r)=>{let i=r+.5-4.8,a=28.09-i*i*1.25;return a<=0||t*t+n*n*1.08>a?null:r>=7?`hair`:r===6?t>2.2&&Math.abs(n)<3&&Vc(t,n,r)<.5?`skin`:`hair`:t<-1.4&&r>=1||Math.abs(n)>3.9&&r>=5?`hair`:Math.abs(n)>4.4&&r>=3&&r<=4&&t>-1&&t<1.5?`skin`:t>3&&r===(e?4:3)&&Math.abs(n)>.9&&Math.abs(n)<2.5?`eye`:e&&t>3.4&&r===2&&Math.abs(n)<1.1?`mouth`:!e&&t>2.4&&r<=5?`skinLit`:`skin`}}var Uc=[W(`head_down`,12,12,10,Hc(!1)),W(`head_up`,12,12,10,Hc(!0)),W(`torso`,11,16,12,(e,t,n)=>{if(n<=1)return U(e,t,2.5,4.2)?`jeans`:null;if(n===11)return U(e,t,2.3,2.8)?`hoodDark`:null;if(e<-2&&n>=8&&Math.abs(t)<3.2)return`hoodDark`;let r=n>=8?6.7:4.9+1.5*Math.min(1,(n-2)/6);return U(e,t,n>=8?2.9:3.3,r)?n===2?`cuff`:e>2.3&&n>=3&&n<=5&&Math.abs(t)<3.2?`hoodDark`:e>2.2&&n>=7&&n<=9&&Math.abs(t)>.7&&Math.abs(t)<1.7?`string`:`hood`:null}),W(`arm`,5,5,1,(e,t)=>U(e,t,1.9,1.9)?`hood`:null),W(`cuffd`,5,5,1,(e,t)=>U(e,t,1.8,1.8)?`cuff`:null),W(`hand`,5,5,1,(e,t)=>U(e,t,1.4,1.4)?`skin`:null),W(`thigh`,5,5,1,(e,t)=>U(e,t,2.3,2.3)?`jeans`:null),W(`shin`,5,5,1,(e,t)=>U(e,t,2,2)?`jeans`:null),W(`boot`,8,5,3,(e,t,n)=>e>-2.6&&e<(n===2?1.2:3.4)&&Math.abs(t)<2?n===0?`sole`:n===2&&e>-.5&&Math.abs(t)<.8?`lace`:`shoe`:null),W(`phone`,4,7,1,(e,t)=>Math.abs(e)<1.6&&Math.abs(t)<3?Math.abs(e)<1.1&&Math.abs(t)<2.5?`screen`:`phone`:null)],Wc=[W(`dog_body`,15,9,6,(e,t,n)=>{let r=n-2.6,i=1-r*r/10;return i<=0||!U(e,t,6.6*Math.sqrt(i),3.3*Math.sqrt(i))?null:e>3.5&&n<=2?`dogWhite`:e>4.6&&n>=4?`collar`:n>=5&&e<2&&e>-4&&Vc(e,t,0)<.3?`dogDark`:`dog`}),W(`dog_head`,9,8,7,(e,t,n)=>{if(e>1.6&&n>=1&&n<=3&&Math.abs(t)<1.9&&e<4.4)return e>3.4&&n>=2?`nose`:n===1&&e>2.6&&Math.abs(t)<.8?`tongue`:`dogWhite`;let r=n-3.2;return Math.abs(t)>2.2&&Math.abs(t)<3.9&&n>=2&&n<=5&&e>-1.6&&e<.8?`dogDark`:!U(e+.6,t,2.9-Math.abs(r)*.25,2.4-Math.abs(r)*.2)||n>5||n<1?null:e>1.2&&n===4&&Math.abs(t)>.7&&Math.abs(t)<1.8?`eye`:`dog`}),W(`dog_leg`,3,3,1,(e,t)=>U(e,t,1.2,1.2)?`dog`:null),W(`dog_paw`,4,3,1,(e,t)=>U(e-.3,t,1.6,1.2)?`dogWhite`:null),W(`dog_tail`,3,3,1,(e,t)=>U(e,t,1,1)?`dog`:null)];function Gc(e,t,n,r,i){return e>r&&n===i&&Math.abs(t)>.7&&Math.abs(t)<2}var Kc=[W(`ping`,10,10,9,(e,t,n)=>{if(n<=1)return Math.abs(t)>1&&Math.abs(t)<2.6&&Math.abs(e)<1.4?`feet`:null;let r=n-4.6,i=4.4*4.4-r*r*1.15;return i<=0||e*e+t*t>i?null:n>=7&&U(e-.6,t-1.4,1.9,1.9)?`white`:Gc(e,t,n,3,4)?`eye`:`red`}),W(`dm`,12,11,8,(e,t,n)=>{if(n===0)return Math.abs(t)>1.2&&Math.abs(t)<2.8&&Math.abs(e)<1.5?`feet`:null;if(e<-3.5&&t>2&&t<4.6&&n<=2&&e>-6)return`blue`;let r=1.8,i=Math.max(Math.abs(e)-3.4000000000000004,0),a=Math.max(Math.abs(t)-2.4000000000000004,0);return i*i+a*a>r*r||n>6?null:n===6&&Math.abs(e)<.6&&(Math.abs(t-2.2)<.6||Math.abs(t)<.6||Math.abs(t+2.2)<.6)?`white`:Gc(e,t,n,4.2,3)?`eye`:n>=5&&U(e-2.5,t-3,1.4,1.4)?`badge`:`blue`}),W(`group`,8,8,6,(e,t,n)=>{if(n===0)return Math.abs(t)>.6&&Math.abs(t)<1.8&&Math.abs(e)<1?`feet`:null;let r=n-3,i=3.2*3.2-r*r*1.3;return i<=0||e*e+t*t>i?null:n>=4&&U(e,t-1.3,1.1,1.1)?`white`:e>2&&n===3&&Math.abs(t)>.4&&Math.abs(t)<1.6?`eye`:`pink`}),W(`news`,14,12,9,(e,t,n)=>n===0?Math.abs(t)>1.5&&Math.abs(t)<3.5&&Math.abs(e)<1.6?`feet`:null:!(Math.abs(e)<6&&Math.abs(t)<5)||n>8?null:n===8?Math.abs(e)<5.5&&Math.abs(t)<4.5?Math.floor(t+6)%2==0&&Math.abs(e)<4?`ink`:`paper`:null:n===5||n===6?`ink`:Gc(e,t,n,5,3)?`eye`:`yellow`),W(`streak`,11,11,12,(e,t,n)=>{if(n===0)return Math.abs(t)>1&&Math.abs(t)<2.5&&Math.abs(e)<1.3?`feet`:null;let r=(n-1)/11,i=4.6*(1-r**1.4)+.4,a=r*r*2.2,o=Math.hypot(e+a,t);return o>i?null:Gc(e,t,n,2.4,4)?`eye`:o<i*.55&&n>=3?`flameTip`:`flame`}),W(`post`,10,13,2,(e,t,n)=>Math.abs(e)<4.6&&Math.abs(t)<6?n===0?`ink`:e>2.6?`blue`:Math.abs(e+2)<1.4&&Math.abs(t+3)<1.6?`badge`:Math.abs(e)<1.6&&Math.abs(t)<4.6&&Math.floor(e+4)%2==0?`feedGlass`:`paper`:null),W(`invite`,12,12,10,(e,t,n)=>n===0?Math.abs(t)>1.3&&Math.abs(t)<3&&Math.abs(e)<1.5?`feet`:null:n===9?Math.abs(e)<.8&&(Math.abs(t-2.5)<.8||Math.abs(t+2.5)<.8)?`ink`:null:Math.abs(e)<5&&Math.abs(t)<5?n>=6?n===8&&Math.abs(e)<3&&Math.abs(t)<3&&Vc(e,t,1)<.5||n>=7&&e<-1.5?`violet`:n===8?`paper`:`violet`:Gc(e,t,n,4.2,3)?`eye`:`paper`:null)];function qc(e,t,n,r,i,a){let o=r+Math.floor(Vc(e*.5,t*.5,0,a)*(i-r+1)+(Math.sin(e*.9+a)+Math.sin(t*1.1-a))*.6);return n>o?null:n===o&&Vc(e,t,3,a)<.06?Vc(e,t,4,a)<.5?`petalW`:`petalY`:Vc(e*.7,t*.7,n,a)<.55?`lush`:`lush2`}var Jc=[W(`planter`,22,22,7,(e,t,n)=>{let r=Math.max(Math.abs(e),Math.abs(t));return r>10.5?null:r>8.6?n<=2?n===2?`stone`:`stoneDark`:null:n===0?null:n===1?`soil`:qc(e,t,n,3,6,1)}),W(`bed`,22,22,6,(e,t,n)=>{let r=Math.hypot(e,t)+(Vc(e,t,9)-.5)*1.6;return r>10?null:n===0?`soil`:qc(e,t,n,r>8?1:2,r>7?4:5,2)}),W(`ring`,30,30,5,(e,t,n)=>{let r=Math.hypot(e,t);return r>14.5||r<5?null:r>12.8||r<6.6?n<=1?n===1?`stone`:`stoneDark`:null:n===0?`soil`:qc(e,t,n,2,4,3)})];function Yc(e,t,n){return(r,i,a)=>{if(a<17&&U(r,i,a<2?2.6:1.8,a<2?2.6:1.8))return`trunk`;for(let[o,s,c,l]of t){let t=r-o,u=i-s,d=(a-c)*1.25;if(t*t+u*u+d*d<=l*l*(.86+.28*Vc(r*.5,i*.5,a*.5,e))){let t=Vc(r/3,i/3,a/3,e);return n&&t>.86?`petalY`:t<.35?`leafDark`:t<.7?`leaf`:`leaf2`}}return null}}var Xc=[W(`tree0`,32,32,36,Yc(1,[[0,0,24,12],[5,-4,20,9],[-5,5,21,9],[2,6,28,8]],!1)),W(`tree1`,32,32,36,Yc(2,[[0,0,26,11],[-6,-3,21,8.5],[6,4,22,8.5],[-2,5,30,7]],!1)),W(`tree2`,32,32,36,Yc(3,[[1,-1,23,12.5],[-4,6,27,8],[6,2,19,8]],!0)),W(`pine`,22,22,34,(e,t,n)=>{if(n<6)return U(e,t,1.6,1.6)?`trunk`:null;let r=(n-6)/27,i=(n-6)%7/7,a=10*(1-r)*(.7+.3*(1-i))+.6;return U(e,t,a,a)?Vc(e/2,t/2,n/2,5)<.3?`leafDark`:`pine`:null}),W(`bench`,24,10,8,(e,t,n)=>n<=2?Math.abs(e)>8.5&&Math.abs(e)<10.5&&Math.abs(t)<3.2?`iron`:null:n===3?Math.abs(e)<11&&Math.abs(t)<3.8&&Math.floor(t+4)%3!=2?`wood`:Math.abs(e)>10.5&&Math.abs(e)<11.5&&Math.abs(t)<3.8?`iron`:null:n>=4&&n<=7?t<-3.2&&t>-4.9&&Math.abs(e)<11&&n!==5?`wood`:Math.abs(e)>10.4&&Math.abs(e)<11.6&&t<-2.8&&t>-4.9?`iron`:null:null),W(`lamp`,6,6,24,(e,t,n)=>n<2?U(e,t,2.1,2.1)?`iron`:null:n<20?U(e,t,.85,.85)?`iron`:null:n===20||n===23?U(e,t,2.4,2.4)?`iron`:null:U(e,t,2.1,2.1)?`lamp`:null),W(`bin`,8,8,8,(e,t,n)=>U(e,t,3,3)?n===7?U(e,t,2.2,2.2)?`iron`:null:n===6?`iron`:`ironGreen`:null),W(`fountain`,46,46,11,(e,t,n)=>{let r=Math.hypot(e,t);return r>22?null:r>18?n<=3?`stone`:null:r>3.2&&r<=18?n<=1?n===1?`water`:`stoneDark`:null:n<=7?r<=2.6?`stone`:null:n===8?r<8?r<6.5?`water`:`stone`:null:n===7&&r<8||r<1.2?`stone`:null}),W(`kiosk`,26,22,21,(e,t,n)=>n>=18?Math.abs(e)<12&&Math.abs(t)<10?n===20?`teal`:`stoneDark`:null:n>=15&&n<=16&&t>8&&t<11&&Math.abs(e)<11?Math.floor(e+12)%4<2?`canvasA`:`canvasB`:!(Math.abs(e)<10&&Math.abs(t)<8)||n>17?null:t>7&&Math.abs(e)<7&&n>=7&&n<=12?`glass`:n<=1?`stoneDark`:`cream`),W(`cart`,22,22,22,(e,t,n)=>n>=18&&n<=19?Math.hypot(e,t)>10.5-(n-18)*3?null:Math.floor((Math.atan2(t,e)+Math.PI)/(Math.PI/4))%2?`canvasA`:`pinkCart`:n===20?Math.hypot(e,t)<1.5?`canvasB`:null:n>8?Math.hypot(e,t)<.8?`iron`:null:Math.abs(t)>6.5&&Math.abs(t)<7.6&&e*e+(n-2)*(n-2)<6.5?`tire`:e<-5.5&&e>-8&&Math.abs(t)<5&&n>=5&&n<=6?`iron`:!(Math.abs(e)<5&&Math.abs(t)<6.5)||n<2?null:n===8||Math.floor(n)%3==0?`cream`:`pinkCart`),W(`truck`,50,26,20,(e,t,n)=>Math.abs(t)>9.5&&Math.abs(t)<11.5&&((e-14)**2+(n-2.5)**2<8||(e+14)**2+(n-2.5)**2<8)?`tire`:t>10&&t<14&&e>-12&&e<10&&n>=13&&n<=14?Math.floor(e+20)%4<2?`canvasA`:`canvasB`:!(Math.abs(e)<22&&Math.abs(t)<10)||n<3||n>17?null:n===17?`cream`:e>18&&n>=10&&n<=15&&Math.abs(t)<8.5||t>9&&e>-11&&e<9&&n>=8&&n<=12?`glass`:n<=8?`cream`:`teal`),W(`hedge`,34,12,9,(e,t,n)=>Math.max(Math.abs(e)/16.5,Math.abs(t)/5.4)+(n>=7?(n-6)*.04:0)>1-Vc(e,t,n,8)*.06?null:Vc(e/2,t/2,n/2,9)<.35?`leafDark`:`hedge`),W(`rock`,13,11,6,(e,t,n)=>{let r=5.6-n*.55+(Vc(e/2,t/2,n,4)-.5)*1.4;return U(e,t,r,r*.8)?`rock`:null}),W(`flowers`,15,15,3,(e,t,n)=>{if(Math.hypot(e,t)>6.8+Vc(e,t,0,6))return null;let r=1+Math.floor(Vc(e,t,1,6)*2.2);if(n>r)return null;if(n===r&&Vc(e,t,2,6)<.28){let n=Vc(e,t,5,6);return n<.35?`petalP`:n<.7?`petalY`:`petalW`}return`grass`}),W(`duck`,9,6,5,(e,t,n)=>n<=2&&U(e+.6,t,3.4,2.1)&&!(n===2&&e>1.4)?n===2&&e<-1.6?`duckHead`:`duck`:n>=2&&n<=4&&U(e-2.2,t,1.2,1.1)?n===3&&e>2.6&&Math.abs(t)>.3?`eye`:`duckHead`:n===3&&e>2.9&&e<4.4&&Math.abs(t)<.6?`bill`:null),W(`swing`,26,14,18,(e,t,n)=>{if(n>=16)return Math.abs(e)<12&&Math.abs(t)<.8?`iron`:null;let r=(16-n)/16*4.5;return Math.abs(Math.abs(e)-11)<.8&&Math.abs(Math.abs(t)-r)<.8||n>=6&&Math.abs(Math.abs(e)-4.5)<2.2&&Math.abs(t)<.6&&(Math.abs(e-4.5)<.6||Math.abs(e+4.5)<.6||Math.abs(Math.abs(e)-6.2)<.6||Math.abs(Math.abs(e)-2.8)<.6)?`iron`:n===5&&Math.abs(Math.abs(e)-4.5)<2.2&&Math.abs(t)<1.4?e>0?`plastic`:`plastic2`:null}),W(`slide`,30,12,14,(e,t,n)=>{if(e<-9&&e>-12&&Math.abs(Math.abs(t)-3)<.8&&n<=13||e<-9&&e>-12&&Math.abs(t)<3&&n%3==0&&n<=11)return`iron`;if(e>=-9&&e<-5&&Math.abs(t)<3.6&&(n===11||n===12))return n===12?`plastic2`:`iron`;let r=11-(e+5)*(10/17);return e>=-5&&e<12&&Math.abs(t)<3.2&&n>=r-1&&n<=r+(Math.abs(t)>2.2?1.5:0)?Math.abs(t)>2.2?`plastic2`:`plastic`:null}),W(`feed`,34,10,62,(e,t,n)=>{let r=Math.max(Math.abs(e)-12.5,0),i=Math.max(Math.abs(n-31)-28,0);if(r*r+i*i>9||Math.abs(t)>3.6)return null;if(t>2.6&&Math.abs(e)<13.5&&n>4&&n<56){let t=(n-5)%9;return t>=1&&t<=7&&Math.abs(e)<12?t>=5&&e<-6?`feedHot`:t===7||t===1?`feedLit`:e<-6?`paper`:Math.abs(e+1)<4.5&&t>=3&&t<=5?`feedLit`:`paper`:`feedGlass`}return t>2.6?`ink`:`feedGlass`}),W(`badgeBall`,12,12,11,(e,t,n)=>{let r=n-5,i=5.4*5.4-r*r;return i<=0||e*e+t*t>i?null:t>3.4&&n>=3&&n<=7&&Math.abs(e)<1.5&&n!==4?`white`:`badge`}),W(`sign`,5,12,12,(e,t,n)=>n<7?U(e,t,.8,.8)?`wood`:null:Math.abs(e)<.8&&Math.abs(t)<5?n===7||n===11||Math.abs(t)>4.2?`signRed`:`sign`:null),W(`rack`,18,5,7,(e,t,n)=>{if(Math.abs(t)>.7)return null;for(let t of[-5.5,0,5.5]){let r=e-t;if(n<4&&Math.abs(Math.abs(r)-2.5)<.6||n>=4&&Math.abs(Math.hypot(r,(n-4)*1.2)-2.5)<.7)return`iron`}return null}),W(`reeds`,7,7,11,(e,t,n)=>{let r=5+Math.floor(Vc(e,t,0,11)*6);return Vc(e,t,1,11)>.42||n>r?null:n>=r-1&&Vc(e,t,2,11)<.35?`trunk`:`reed`}),W(`post`,3,3,9,(e,t)=>U(e,t,1.1,1.1)?`wood`:null),W(`rail`,2,2,1,(e,t)=>U(e,t,.8,.8)?`wood`:null),W(`bollard`,4,4,7,(e,t,n)=>U(e,t,1.6,1.6)?n>=5?`stone`:`iron`:null),W(`pigeon`,7,5,4,(e,t,n)=>n===0?Math.abs(t)<1&&Math.abs(e)<.6?`bill`:null:n>=1&&n<=2&&U(e+.5,t,2.8,1.6)?n===2&&e>.8?`pigeonNeck`:`pigeon`:n>=2&&U(e-2,t,1,1)?n===3&&e>2.4&&Math.abs(t)>.3?`eye`:`pigeon`:null),W(`blanket`,28,28,1,(e,t)=>Math.abs(e)<13&&Math.abs(t)<13?(Math.floor(e/3.25+8)+Math.floor(t/3.25+8))%2?`canvasB`:`canvasA`:null)],Zc=[0,1,2].map(e=>W(`tuft`+e,5,5,4,(t,n,r)=>{let i=[[-1.2,.4,3+ +(e===1)],[.6,-1.1,2+e%2],[1.1,1,3],[-.2,-.1,4-(e===2)]];for(let[e,a,o]of i)if(Math.abs(t-e)<.6&&Math.abs(n-a)<.6&&r<o)return r>=o-1?`leaf2`:r===0?`leafDark`:`grass`;return null})),Qc=Object.entries({_j1:{hood:`npcTeal`,hoodDark:`npcTeal`,cuff:`npcTeal`,jeans:`npcBlack`,skin:`skin2`,skinLit:`skinLit2`,hair:`hair`},_j2:{hood:`npcLilac`,hoodDark:`npcLilac`,cuff:`npcLilac`,jeans:`jeans`,skin:`skin`,hair:`hairBlond`},_s1:{hood:`npcMustard`,hoodDark:`npcMustard`,cuff:`npcMustard`,jeans:`npcBlack`,skin:`skin3`,hair:`hairGrey`},_s2:{hood:`npcRed`,hoodDark:`npcRed`,cuff:`npcRed`,jeans:`jeans`,skin:`skin2`,skinLit:`skinLit2`,hair:`hair`}}).flatMap(([e,t])=>Uc.map(n=>W(n.name+e,n.w,n.h,n.layers,(e,r,i)=>{let a=n.fn(e,r,i);return a?t[a]??a:null}))),$c=[`red`,`blue`,`pink`,`yellow`,`flame`,`violet`],el=[...$c.map(e=>W(`bfly_open_`+e,9,14,1,(t,n)=>{if(Math.abs(n)<.6&&Math.abs(t)<3.2)return`feet`;let r=Math.abs(n);return U(t-.8,r-3.4,3,2.6)?r>5.2&&t>0||t>2.6&&r>4?`white`:e:U(t+2,r-2.6,1.9,2)?r>3.8?`feet`:e:null})),...$c.map(e=>W(`bfly_shut_`+e,9,3,4,(t,n,r)=>r===0?Math.abs(n)<.6&&Math.abs(t)<3.2?`feet`:null:Math.abs(n)<.6&&U(t-.3,(r-1.5)*.6,2.8,1.6)?e:null)),W(`bird_up`,9,11,3,(e,t,n)=>n===0?U(e,t,3,1.4)?`pigeon`:null:n===1?U(e-2.6,t,1.2,1.1)?e>3.2?`bill`:`dogDark`:U(e,t,2.6,1.3)?`dog`:null:Math.abs(t)>1&&Math.abs(t)<5&&U(e+.5,0,1.8,3)?`dogDark`:null),W(`bird_down`,9,11,2,(e,t,n)=>n===0?Math.abs(t)>1&&U(e+.5,Math.abs(t)-3.2,1.6,2.2)||U(e,t,3,1.4)?Math.abs(t)>1?`dogDark`:`pigeon`:null:U(e-2.6,t,1.2,1.1)?e>3.2?`bill`:`dogDark`:U(e,t,2.6,1.3)?`dog`:null)],tl=[...Uc,...Wc,...Kc,...Jc,...Xc,...Zc,...el,...Qc],nl={ping:{kind:`ping`,label:`ping`,speed:30,mute:.75,size:4.5,minutes:2},dm:{kind:`dm`,label:`direct message`,speed:22,mute:.95,size:4.5,minutes:3},group:{kind:`group`,label:`group chat`,speed:34,mute:.4,size:3,minutes:1},news:{kind:`news`,label:`breaking news`,speed:20,mute:1.5,size:6,minutes:4},streak:{kind:`streak`,label:`streak`,speed:26,mute:1.2,size:4.5,minutes:3},invite:{kind:`invite`,label:`invite`,speed:17,mute:1.15,size:5,minutes:3},post:{kind:`post`,label:`post`,speed:0,mute:.3,size:4,minutes:1}},rl=[{theme:`plaza`,title:`the plaza`,clock:`8:40 am`,sun:24,sunTurn:-.5,need:5,offer:7,spawn:2.25,spawnMin:1.27,cap:7,table:{ping:6,dm:2}},{theme:`park`,title:`the park`,clock:`12:15 pm`,sun:62,sunTurn:-1.2,need:6,offer:8,spawn:1.88,spawnMin:1.05,cap:9,table:{ping:5,dm:3,group:2,streak:2}},{theme:`pond`,title:`the pond`,clock:`3:30 pm`,sun:40,sunTurn:-2.1,need:6,offer:8,spawn:1.72,spawnMin:.98,cap:10,table:{ping:5,dm:3,group:3,streak:2,news:1}},{theme:`meadow`,title:`the meadow`,clock:`6:50 pm`,sun:11,sunTurn:-2.7,need:7,offer:9,spawn:1.58,spawnMin:.9,cap:12,table:{ping:3,dm:3,group:3,streak:3,news:3,invite:3}},{theme:`feed`,title:`the feed`,clock:`9:20 pm`,sun:8,sunTurn:2.6,need:4,offer:4,spawn:2.17,spawnMin:1.42,cap:10,table:{ping:4,dm:3,group:2,news:2,invite:2}}],il={speed:46,lookSpeed:.72,lookFull:!1,lookTime:3.2,fomoDrain:1/4.5,forced:1.6,graces:0,range:92,cone:.62,muteRate:1,slowLook:.55,critterSpeed:1,spawnMul:1,capAdd:0,fillTime:1.5,cracks:3,sprout:9,minutesMul:1,mendOnPatch:!0,dog:!1,lowBattery:!1,noGroup:!1,watch:!1,mutedSplit:!1},al=[{id:`sunglasses`,name:`sunglasses`,line:`look up 40% longer before the FOMO hits`,rarity:`common`,effects:[{mul:`lookTime`,v:1.4}],stack:!0},{id:`flip`,name:`flip phone`,line:`30% fewer notifications`,rarity:`rare`,effects:[{mul:`spawnMul`,v:1/.7}]},{id:`dog`,name:`a good dog`,line:`finds the grass and barks off anything that gets close`,rarity:`rare`,effects:[{set:`dog`}],unlock:`grass25`},{id:`airplane`,name:`airplane mode`,line:`nothing reaches you for 3 seconds`,rarity:`common`,effects:[],active:`airplane`},{id:`dnd`,name:`do not disturb`,line:`a push that clears the space around you`,rarity:`common`,effects:[],active:`dnd`},{id:`blanket`,name:`picnic blanket`,line:`lay it down: nothing can step on it`,rarity:`rare`,effects:[],active:`blanket`,unlock:`stage3`},{id:`barefoot`,name:`barefoot`,line:`touch grass twice as fast, walk 10% slower`,rarity:`common`,effects:[{mul:`fillTime`,v:.5},{mul:`speed`,v:.9}]},{id:`earbuds`,name:`birdsong earbuds`,line:`FOMO drains twice as fast`,rarity:`common`,effects:[{mul:`fomoDrain`,v:2}],stack:!0},{id:`bike`,name:`bike`,line:`walk 30% faster`,rarity:`common`,effects:[{mul:`speed`,v:1.3}]},{id:`protector`,name:`screen protector`,line:`one more crack before the screen goes`,rarity:`common`,effects:[{add:`cracks`,v:1}],stack:!0},{id:`hat`,name:`sun hat`,line:`your look is 35% wider`,rarity:`common`,effects:[{mul:`cone`,v:1.35}]},{id:`thumb`,name:`green thumb`,line:`the grass you grow spreads 60% wider`,rarity:`common`,effects:[{mul:`sprout`,v:1.6}],stack:!0},{id:`harder`,name:`touch it harder`,line:`grass fills twice as fast`,rarity:`rare`,effects:[{mul:`fillTime`,v:.5}],unlock:`win1`},{id:`grayscale`,name:`grayscale mode`,line:`notifications move 15% slower`,rarity:`common`,effects:[{mul:`critterSpeed`,v:.85}],stack:!0},{id:`battery`,name:`low battery`,line:`every 20 s your phone dies for 4: free look, no FOMO`,rarity:`rare`,effects:[{set:`lowBattery`}],unlock:`mute100`},{id:`mutegroups`,name:`mute group chats`,line:`group chats stop coming`,rarity:`common`,effects:[{set:`noGroup`}],unlock:`stage2`},{id:`unsub`,name:`unsubscribe`,line:`mute things 35% faster`,rarity:`common`,effects:[{mul:`muteRate`,v:1.35}],stack:!0},{id:`watch`,name:`smartwatch`,line:`arrows show what is coming from off screen`,rarity:`common`,effects:[{set:`watch`}]},{id:`kite`,name:`kite`,line:`walk at full speed while you look up`,rarity:`rare`,effects:[{set:`lookFull`}],unlock:`stage4`},{id:`breath`,name:`deep breath`,line:`once per park, FOMO doesn’t pull your head down`,rarity:`common`,effects:[{add:`graces`,v:1}],stack:!0},{id:`binoculars`,name:`binoculars`,line:`mute from 30% further away`,rarity:`common`,effects:[{mul:`range`,v:1.3}]},{id:`golden`,name:`golden hour`,line:`25% more minutes outside`,rarity:`common`,effects:[{mul:`minutesMul`,v:1.25}],stack:!0},{id:`doom`,name:`doomscroll deal`,line:`+60% minutes outside, 40% more notifications`,rarity:`cursed`,effects:[{mul:`minutesMul`,v:1.6},{mul:`spawnMul`,v:1/1.4}]},{id:`receipts`,name:`read receipts`,line:`muted things are worth triple, two more come at once`,rarity:`cursed`,effects:[{set:`mutedSplit`},{add:`capAdd`,v:2}]}],ol=[{id:`stage2`,line:`reach the park`},{id:`stage3`,line:`reach the pond`},{id:`stage4`,line:`reach the meadow`},{id:`grass25`,line:`touch 25 patches of grass`},{id:`mute100`,line:`mute 100 notifications`},{id:`win1`,line:`make it through a whole day`}];function sl(e){let t={...il};for(let n of e){let e=al.find(e=>e.id===n);if(e)for(let n of e.effects)`add`in n?t[n.add]+=n.v:`mul`in n?t[n.mul]*=n.v:t[n.set]=!0}return t}var cl={airplane:{cooldown:16,time:3},dnd:{cooldown:9,time:.35},blanket:{cooldown:18,time:8}},ll=e=>e*e*(3-2*e);function ul(e,t,n){let r=(t-e)%mc;return r>Math.PI&&(r-=mc),r<-Math.PI&&(r+=mc),e+r*n}function dl(e,t,n,r,i){let a=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2],c=Math.hypot(a,o,s)||1e-6;a/=c,o/=c,s/=c;let l=Math.min(Math.max(c,Math.abs(n-r)+.001),n+r-.001),u=(n*n+l*l-r*r)/(2*n*l),d=Math.sqrt(Math.max(0,1-u*u)),f=i[0]*a+i[1]*o+i[2]*s,p=i[0]-f*a,m=i[1]-f*o,h=i[2]-f*s,g=Math.hypot(p,m,h);return g<1e-6?(p=0,m=0,h=1):(p/=g,m/=g,h/=g),[e[0]+a*n*u+p*n*d,e[1]+o*n*u+m*n*d,e[2]+s*n*u+h*n*d]}var fl={thigh:7,shin:7,ankle:1.5,hipHalf:2.4,kneeHint:1,standHip:13.2,stride:18,duty:.6,lift:2.4,bob:.35,twist:.16,spine:9.5,arms:!0,shoulderHalf:7.5,upperArm:4.6,foreArm:4.6,armSwing:.55};function pl(e){let t={...fl,...e},n={c:t,x:0,y:0,h:0,dx:1,dy:0,phase:0,hipZ:t.standHip,steps:0,feet:[],crouch:0};for(let e=0;e<2;e++)n.feet.push({x:0,y:0,z:0,rot:0,planted:!0,fx:0,fy:0,frot:0});return hl(n,0,0,0),n}function ml(e,t,n){let r=t?1:-1,i=e.c;return[e.x-Math.sin(n)*r*i.hipHalf,e.y+Math.cos(n)*r*i.hipHalf]}function hl(e,t,n,r){e.x=t,e.y=n,e.h=r,e.dx=Math.cos(r),e.dy=Math.sin(r),e.hipZ=e.c.standHip;for(let t=0;t<2;t++){let n=ml(e,t,r),i=e.feet[t];i.x=n[0],i.y=n[1],i.z=0,i.rot=r,i.planted=!0}}function gl(e,t,n,r,i){let a=e.c,o=t-e.x,s=n-e.y,c=Math.hypot(o,s);e.x=t,e.y=n,e.h=r,c>1e-6&&(e.dx=o/c,e.dy=s/c),e.phase=(e.phase+c/a.stride)%1;let l=a.duty*a.stride,u=0;for(let t=0;t<2;t++){let n=e.feet[t],i=ml(e,t,r),o=(e.phase+t*.5)%1;if(o<a.duty){if(!n.planted){let t=l/2-o*a.stride;n.planted=!0,n.x=i[0]+e.dx*t,n.y=i[1]+e.dy*t,n.rot=r,e.steps++}n.z=0,u=Math.max(u,Math.hypot(n.x-i[0],n.y-i[1]))}else{n.planted&&(n.planted=!1,n.fx=n.x,n.fy=n.y,n.frot=n.rot);let t=(o-a.duty)/(1-a.duty),s=ll(t),c=(1-o)*a.stride+l/2;n.x=n.fx+(i[0]+e.dx*c-n.fx)*s,n.y=n.fy+(i[1]+e.dy*c-n.fy)*s,n.z=a.lift*Math.sin(Math.PI*t),n.rot=ul(n.frot,r,s)}}let d=a.thigh+a.shin-.3,f=a.ankle+Math.sqrt(Math.max(1,d*d-u*u)),p=Math.min(a.standHip,f);e.hipZ+=(p-e.hipZ)*Math.min(1,(i||1/60)*14),e.hipZ>f&&(e.hipZ=f)}function _l(e){let t=e.c,n=e.phase*mc,r=[Math.cos(e.h),Math.sin(e.h),0],i=t.twist*Math.cos(n),a=e.h+i,o=e.h-i*1.2,s=e.hipZ-t.bob*Math.cos(2*n)-(e.crouch||0),c={x:e.x,y:e.y,heading:e.h,phase:e.phase,pelvis:[e.x,e.y,s],top:[e.x,e.y,s+t.spine],hipsAngle:a,shouldersAngle:o,legs:[],arms:[]};for(let i=0;i<2;i++){let l=i?1:-1,u=e.feet[i],d=[e.x-Math.sin(a)*l*t.hipHalf,e.y+Math.cos(a)*l*t.hipHalf,s],f=[u.x,u.y,u.z+t.ankle];if(c.legs.push({hip:d,knee:dl(d,f,t.thigh,t.shin,[r[0]*t.kneeHint,r[1]*t.kneeHint,0]),ankle:f,sole:[u.x,u.y,u.z],rot:u.rot,planted:u.planted}),!t.arms)continue;let p=[e.x-Math.sin(o)*l*t.shoulderHalf,e.y+Math.cos(o)*l*t.shoulderHalf,s+t.spine],m=l*t.armSwing*Math.cos(n),h=(t.upperArm+t.foreArm)*.93,g=[p[0]+r[0]*Math.sin(m)*h,p[1]+r[1]*Math.sin(m)*h,p[2]-Math.cos(m)*h];c.arms.push({shoulder:p,elbow:dl(p,g,t.upperArm,t.foreArm,[-r[0],-r[1],0]),hand:g})}return c}var G=1/60,vl={mx:0,my:0,look:!1,item:!1,pick:-1,aim:NaN},yl={thigh:7,shin:7,ankle:1.5,hipHalf:2.3,standHip:13,kneeHint:1,stride:17,duty:.6,lift:2,bob:.3,twist:.12,spine:9.2,arms:!0,shoulderHalf:6.6,upperArm:4.4,foreArm:4.2,armSwing:.45},bl={thigh:3.4,shin:3.4,ankle:.8,hipHalf:1.9,standHip:6.2,kneeHint:-1,stride:9,duty:.55,lift:1.4,bob:.25,twist:.05,spine:0,arms:!1};function xl(e){let t={seed:e.seed>>>0,daily:!!e.daily,day:e.day||1,items:[...e.items||[]],stats:sl(e.items||[]),unlocked:e.unlocked||[],active:null,activeCd:0,activeT:0,cracks:0,minutes:0,muted:0,touchedTotal:0,lookTime:0,hits:0,bestStreak:0,swiped:0,phase:`play`,phaseT:0,draft:[],draftRng:lc(e.seed^20973),time:0};for(let e of t.items){let n=al.find(t=>t.id===e);n?.active&&(t.active=n.active)}let n={run:t,f:0,freeze:0,prevItem:!1,events:[],r:lc(e.seed^42405)};return Sl(n,0),n}function Sl(e,t){let n=rl[t],r=bc(n.theme,e.run.seed+t*7919>>>0,n.offer);e.st={i:t,def:n,park:r,t:0,postIn:5,fallT:0,critters:[],zones:[],spawnIn:2.2,waveIn:4,touched:0,feedHp:4,graces:e.run.stats.graces,nextId:1};let i=pl(yl),[a,o]=r.spawn,s=-Math.PI/2;if(hl(i,a,o,s),e.me={x:a,y:o,h:s,walker:i,look:0,fomo:0,forced:0,inv:1.5,moving:0,battery:0,dead:!1,meeting:0,gaze:s,streak:0,kneel:0,swipeCd:0},e.dog=null,e.run.stats.dog){let t=pl(bl),n=pl(bl),r=a+14,i=o+4;hl(t,r+4,i,s),hl(n,r-4,i,s),n.phase=.5,e.dog={front:t,back:n,x:r,y:i,h:s,sit:!1,barkCd:1,bark:0,target:-1}}e.run.phase=`play`,e.run.phaseT=0,e.events.push({e:`stage`,i:t})}var Cl=e=>Math.min(3,1+.4*Math.max(0,e-1)),wl=e=>.92**(e.run.day-1);function Tl(e,t,n,r,i=!1){let a={id:e.st.nextId++,kind:t,small:i,x:n,y:r,h:0,ph:e.r(),mute:0,state:`chase`,t:0,cd:z(e.r,.5,1.5),tx:0,ty:0,anchor:-1,orbitA:e.r()*mc,kx:0,ky:0,born:0,dropCd:2};return t===`streak`&&(a.state=`orbit`,a.anchor=El(e,n,r)),e.st.critters.push(a),a}function El(e,t,n){let r=-1,i=1e9;return e.st.park.patches.forEach((e,a)=>{if(e.done)return;let o=Math.hypot(e.x-t,e.y-n);o<i&&(i=o,r=a)}),r}function Dl(e){let{park:t}=e.st,n=e.me;for(let r=0;r<30;r++){let r=e.r()*mc,i=z(e.r,150,200),a=hc(n.x+Math.cos(r)*i,10,t.w-10),o=hc(n.y+Math.sin(r)*i*.8,10,t.h-10);if(!(Math.hypot(a-n.x,o-n.y)<110)&&!(t.pond&&vc(t.pond,a,o,4)))return[a,o]}return[hc(n.x+160,10,t.w-10),10]}function Ol(e,t,n,r){if(t===`group`)for(let t=0;t<5;t++){let i=Tl(e,`group`,n+Math.cos(t*1.3)*7,r+Math.sin(t*1.3)*7,!0);i.ph=t/5}else Tl(e,t,n,r);let i=e.st.critters[e.st.critters.length-1];e.events.push({e:`ping`,kind:t,x:n,y:r,id:i.id}),e.me.look>.5&&!e.me.dead&&(e.me.fomo=Math.min(.98,e.me.fomo+.05))}function kl(e,t){e.f++;let n=e.run,r=t.item&&!e.prevItem;if(e.prevItem=t.item,e.freeze>0){e.freeze-=G;return}if(n.phaseT+=G,n.phase===`clear`){n.phaseT>2.6&&(e.st.i>=rl.length-1?(n.phase=`won`,n.phaseT=0,e.events.push({e:`win`})):(n.phase=`draft`,n.phaseT=0,n.draft=Ml(e))),Al(e);return}if(n.phase===`draft`){t.pick>=0&&t.pick<n.draft.length&&n.phaseT>.4&&Nl(e,n.draft[t.pick]);return}if(n.phase!==`play`){Al(e);return}n.time+=G,e.st.t+=G,e.st.fallT>0&&(e.st.fallT+=G);let i=n.stats,a=e.me,o=e.st,s=o.park;if(i.lowBattery){a.battery+=G;let t=a.battery%24>20;t!==a.dead&&(a.dead=t,e.events.push({e:`battery`,dead:t}),t&&(a.forced=0))}let c=(t.look||a.dead)&&a.forced<=0,l=a.look;a.look+=(+!!c-a.look)*.1,l<.5&&a.look>=.5&&e.events.push({e:`lookup`}),l>=.5&&a.look<.5&&(e.events.push({e:`lookdown`}),a.streak=0);let u=Cc(s,a.x,a.y);if(c&&!a.dead){if(a.fomo+=G/i.lookTime,a.fomo>=1){if(o.graces>0)o.graces--,a.fomo=.45,e.events.push({e:`grace`});else if(a.fomo=1,a.forced=i.forced,e.events.push({e:`fomo`}),o.critters.length<o.def.cap+i.capAdd+4)for(let t=0;t<2;t++){let[t,n]=Dl(e);Ol(e,`ping`,t,n)}}}else a.fomo=Math.max(0,a.fomo-G*i.fomoDrain*(u?1.5:1)*(a.forced>0?.6:1));a.forced=Math.max(0,a.forced-G);let d=a.look>.5;d&&(n.lookTime+=G);let f=1;a.meeting=0;for(let e of o.zones)e.kind===`meeting`&&e.tele<=0&&Math.hypot(a.x-e.x,a.y-e.y)<e.r&&(f=.45,a.meeting=1,a.fomo=Math.min(.99,a.fomo+G*.12));let p=Math.hypot(t.mx,t.my);if(a.moving=0,p>.08){let e=t.mx/Math.max(1,p),n=t.my/Math.max(1,p),r=i.speed*(d&&!i.lookFull?i.lookSpeed:1)*f*Math.min(1,p),o=a.x+e*r*G,c=a.y+n*r*G;Sc(s,o,a.y,4.5)||(a.x=o),Sc(s,a.x,c,4.5)||(a.y=c);let l=Math.atan2(n,e);a.h+=gc(a.h,l)*.2,a.moving=Math.min(1,p)}let m=a.h;if(t.aim!==void 0&&Number.isFinite(t.aim))m=t.aim;else if(a.look>.3){let e=1e9;for(let t of o.critters){let n=Math.atan2(t.y-a.y,t.x-a.x),r=Math.abs(gc(a.h,n)),o=Math.hypot(t.x-a.x,t.y-a.y);o<i.range*1.1&&r<1.1&&r+o/200<e&&(e=r+o/200,m=n)}}a.gaze+=gc(a.gaze,m)*.22;let h=s.patches.some(e=>!e.done&&Math.hypot(e.x-a.x,e.y-a.y)<e.r),g=a.kneel;a.kneel+=((h&&a.moving<.1?1:0)-a.kneel)*.14,g<.6&&a.kneel>=.6&&e.events.push({e:`kneel`,x:a.x,y:a.y}),a.walker.crouch=a.kneel*5.5;let _=a.walker.phase;if(gl(a.walker,a.x,a.y,a.h,G),Math.floor(a.walker.phase*2)!==Math.floor(_*2)&&e.events.push({e:`step`,x:a.x,y:a.y,grass:u}),d){let t=i.sprout,r=Math.floor((a.x-t)/4),o=Math.floor((a.x+t)/4),c=Math.floor((a.y-t)/4),l=Math.floor((a.y+t)/4),d=!1;for(let e=c;e<=l;e++)for(let n=r;n<=o;n++){if(n<0||e<0||n>=s.gw||e>=s.gh)continue;let r=(n+.5)*4,i=(e+.5)*4,o=Math.hypot(r-a.x,i-a.y);if(o>t||s.pond&&vc(s.pond,r,i,2))continue;let c=e*s.gw+n,l=G*520*(1-o/t*.6);if(s.grid[c]<255){let e=s.grid[c];s.grid[c]=Math.min(255,e+l),e<=128&&s.grid[c]>128&&(d=!0)}}d&&e.f%6==0&&e.events.push({e:`sprout`,x:a.x,y:a.y}),n.minutes+=G*i.minutesMul*(u?1.5:1)}for(let t=0;t<s.patches.length;t++){let r=s.patches[t];if(r.done)continue;let c=Math.hypot(r.x-a.x,r.y-a.y)<r.r;if(c&&a.kneel>.55&&(!r.ring||d)){let s=e.dog&&e.dog.sit&&e.dog.target===t?1.5:1;if(r.fill+=G/(i.fillTime*(r.ring?1.4:1))*s,r.fill>=1){if(r.done=!0,r.fill=1,o.touched++,n.touchedTotal++,n.minutes+=10*i.minutesMul,e.events.push({e:`patch`,x:r.x,y:r.y,ring:r.ring}),i.mendOnPatch&&n.cracks>0&&(n.cracks--,e.events.push({e:`mend`})),r.ring){o.feedHp--,o.feedHp<=0&&(o.fallT=.001),e.events.push({e:`feedhit`,left:o.feedHp}),e.freeze=.18,o.waveIn=Math.max(o.waveIn,4);for(let e of o.critters){let t=e.x-a.x,n=e.y-a.y,r=Math.hypot(t,n)||1;r<140&&(e.kx=t/r*240,e.ky=n/r*240,e.state=`stun`,e.t=1.4)}}else e.freeze=.08;e.dog&&e.dog.target===t&&(e.dog.target=-1,e.dog.sit=!1)}}else c||(r.fill=Math.max(0,r.fill-G/3))}if(o.touched>=o.def.need){n.phase=`clear`,n.phaseT=0,n.minutes+=(o.def.theme===`feed`?60:15)*i.minutesMul,n.cracks>0&&(n.cracks--,e.events.push({e:`mend`})),e.events.push({e:`clear`}),e.freeze=.25,o.critters.forEach(t=>{e.events.push({e:`mute`,kind:t.kind,x:t.x,y:t.y,small:t.small,streak:0})}),o.critters.length=0,o.zones=o.zones.filter(e=>e.kind===`blanket`);return}let v=o.def.cap+i.capAdd+Math.floor((n.day-1)/2),y=Math.min(1,o.t/80);if(o.spawnIn-=G,o.spawnIn<=0&&(o.spawnIn=(o.def.spawn+(o.def.spawnMin-o.def.spawn)*y)*i.spawnMul*wl(e),o.critters.length<v)){let t=Object.keys(o.def.table).filter(e=>!(e===`group`&&i.noGroup)),n=fc(e.r,t,e=>o.def.table[e]||0),[r,a]=Dl(e);Ol(e,n,r,a)}if(s.feed&&o.feedHp>0&&(o.postIn-=G,o.postIn<=0)){o.postIn=(3.8+o.feedHp*.5)*wl(e);let t=o.feedHp<=2?2:1;for(let n=0;n<t;n++){let r=Tl(e,`post`,s.feed[0]+(n-(t-1)/2)*10,s.feed[1]+12);r.state=`tele`,r.t=.8,r.tx=a.x+(n-(t-1)/2)*14,r.ty=a.y,r.born=.5,e.events.push({e:`tele`,kind:`post`,x:r.x,y:r.y})}}if(s.feed&&(o.waveIn-=G,o.waveIn<=0&&(o.waveIn=7.5*i.spawnMul*wl(e),o.critters.length<v+3))){let t=2+Math.floor((4-o.feedHp)/2);for(let n=0;n<t;n++){let t=e.r()*mc;Ol(e,dc(e.r,[`ping`,`ping`,`dm`,`news`,`invite`]),s.feed[0]+Math.cos(t)*24,s.feed[1]+Math.sin(t)*20)}e.events.push({e:`wave`})}if(n.active&&(n.activeCd=Math.max(0,n.activeCd-G),n.activeT=Math.max(0,n.activeT-G),r&&n.activeCd<=0)){let t=cl[n.active];if(n.activeCd=t.cooldown,n.activeT=t.time,e.events.push({e:`item`,id:n.active}),n.active===`dnd`)for(let e of o.critters){let t=e.x-a.x,n=e.y-a.y,r=Math.hypot(t,n)||1;r<80&&(e.kx=t/r*190,e.ky=n/r*190,e.state=`stun`,e.t=.9)}n.active===`blanket`&&o.zones.push({kind:`blanket`,x:a.x,y:a.y,r:22,tele:0,t:t.time})}let b=n.active===`airplane`&&n.activeT>0;if(a.swipeCd=Math.max(0,a.swipeCd-G),t.dismiss&&a.swipeCd<=0){let r=o.critters.findIndex(e=>e.id===t.dismiss),i=r>=0?o.critters[r]:null;if(i&&Math.hypot(i.x-a.x,i.y-a.y)<170){o.critters.splice(r,1),n.swiped++;let t=i.x-a.x,s=i.y-a.y,c=Math.hypot(t,s)||1;if(e.events.push({e:`swipe`,kind:i.kind,x:i.x,y:i.y,dx:t/c,dy:s/c,small:i.small}),i.kind===`group`)for(let n=o.critters.length-1;n>=0;n--){let r=o.critters[n];r.kind===`group`&&Math.hypot(r.x-i.x,r.y-i.y)<22&&(o.critters.splice(n,1),e.events.push({e:`swipe`,kind:r.kind,x:r.x,y:r.y,dx:t/c,dy:s/c,small:!0}))}a.swipeCd=.8,a.fomo=Math.min(.95,a.fomo+(a.look>.5?.08:0))}else a.swipeCd=.35,e.events.push({e:`swipemiss`})}let x=1-i.slowLook*a.look,S=i.critterSpeed*(1+.035*(n.day-1));for(let t=o.critters.length-1;t>=0;t--){let r=o.critters[t],c=nl[r.kind];r.born+=G;let l=a.x-r.x,u=a.y-r.y,d=Math.hypot(l,u)||1;l/=d,u/=d;let f=Cc(s,r.x,r.y)?.72:1,p=c.speed*S*x*f,m=0,h=0;if(r.cd-=G,r.t-=G,r.dropCd-=G,r.state===`stun`)r.t<=0&&(r.state=r.kind===`streak`?`orbit`:`chase`);else if(r.kind===`post`){if(r.state===`tele`){if(r.t<=0){r.state=`dash`,r.t=2.2;let e=r.tx-r.x,t=r.ty-r.y,n=Math.hypot(e,t)||1;r.kx=0,r.tx=e/n,r.ty=t/n}}else if(m=r.tx*105*S,h=r.ty*105*S,r.t<=0){o.critters.splice(t,1);continue}}else if(r.kind===`dm`){if(r.state===`chase`)m=l*p,h=u*p,d<76&&r.cd<=0&&(r.state=`tele`,r.t=.75,r.tx=a.x,r.ty=a.y,e.events.push({e:`tele`,kind:`dm`,x:r.x,y:r.y}));else if(r.state===`tele`)r.t<=0&&(r.state=`dash`,r.t=.5,e.events.push({e:`dash`,x:r.x,y:r.y}));else if(r.state===`dash`){let e=r.tx-r.x,t=r.ty-r.y,n=Math.hypot(e,t)||1,i=165*S*(.6+.4*x);m=e/n*i,h=t/n*i,(r.t<=0||n<3)&&(r.state=`chase`,r.cd=2.2)}}else if(r.kind===`streak`){if((r.anchor<0||s.patches[r.anchor]?.done)&&(r.anchor=El(e,r.x,r.y)),r.anchor<0&&(r.state=r.state===`orbit`?`chase`:r.state),r.state===`orbit`){let t=s.patches[r.anchor];r.orbitA+=G*1.5*x;let n=t.x+Math.cos(r.orbitA)*26,i=t.y+Math.sin(r.orbitA)*22,o=n-r.x,c=i-r.y,l=Math.hypot(o,c)||1,u=Math.min(l*4,p*2.2);m=o/l*u,h=c/l*u,d<50&&r.cd<=0&&(r.state=`tele`,r.t=.5,r.tx=a.x,r.ty=a.y,e.events.push({e:`tele`,kind:`streak`,x:r.x,y:r.y}))}else if(r.state===`tele`)r.t<=0&&(r.state=`lunge`,r.t=.55);else if(r.state===`lunge`){let e=r.tx-r.x,t=r.ty-r.y,n=Math.hypot(e,t)||1;m=e/n*120*S,h=t/n*120*S,(r.t<=0||n<3)&&(r.state=r.anchor>=0?`orbit`:`chase`,r.cd=2.4)}else m=l*p,h=u*p}else{if(r.kind===`group`){let e=0,t=0;for(let n of o.critters){if(n===r||n.kind!==`group`)continue;let i=r.x-n.x,a=r.y-n.y,o=Math.hypot(i,a);o<9&&o>0&&(e+=i/o*(9-o),t+=a/o*(9-o))}let n=Math.sin(o.t*3+r.ph*mc)*.6;m=(l-u*n)*p+e*6,h=(u+l*n)*p+t*6}else m=l*p,h=u*p;r.kind===`invite`&&r.dropCd<=0&&d<105&&(r.dropCd=5,o.zones.push({kind:`meeting`,x:a.x,y:a.y,r:20,tele:1.1,t:3.2}),e.events.push({e:`tele`,kind:`invite`,x:a.x,y:a.y}))}r.x+=(m+r.kx)*G,r.y+=(h+r.ky)*G,r.kx*=.9,r.ky*=.9,Math.abs(m)+Math.abs(h)>1&&(r.h=Math.atan2(h,m)),r.ph+=G*2.4*x;for(let e of s.props)for(let t of e.cols){let e=r.x-t[0],n=r.y-t[1],i=Math.hypot(e,n),a=t[2]+c.size*.8;i<a&&i>0&&(r.x=t[0]+e/i*a,r.y=t[1]+n/i*a)}for(let e of o.zones)if(e.kind===`blanket`){let t=r.x-e.x,n=r.y-e.y,i=Math.hypot(t,n)||1,a=e.r+c.size;i<a&&(r.x=e.x+t/i*a,r.y=e.y+n/i*a)}r.x=hc(r.x,4,s.w-4),r.y=hc(r.y,4,s.h-4);let g=Math.atan2(r.y-a.y,r.x-a.x);if(a.look>.6&&(d<i.range*.62||d<i.range&&Math.abs(gc(a.gaze,g))<i.cone)?r.mute+=G*i.muteRate/c.mute:r.mute=Math.max(0,r.mute-G*.7),r.mute>=1){if(o.critters.splice(t,1),n.muted++,a.look>.5&&a.streak++,n.minutes+=c.minutes*i.minutesMul*(i.mutedSplit?3:1)*Cl(a.streak),n.bestStreak=Math.max(n.bestStreak,a.streak),e.events.push({e:`mute`,kind:r.kind,x:r.x,y:r.y,small:r.small,streak:a.streak}),r.kind===`news`&&!r.small)for(let t=-1;t<=1;t+=2){let n=Tl(e,`ping`,r.x-u*10*t,r.y+l*10*t);n.kx=-u*t*60,n.ky=l*t*60,n.mute=0}continue}let _=c.size*(r.small?.8:1)+3.5;if(d<_+2&&b)r.kx=-l*140,r.ky=-u*140,r.state=`stun`,r.t=.5;else if(d<_&&a.inv<=0&&r.born>.3){o.critters.splice(t,1),n.cracks++,n.hits++,a.inv=1.4,e.freeze=.12,e.events.push({e:`hit`,kind:r.kind,x:r.x,y:r.y});let c=a.x-l*7,d=a.y-u*7;if(Sc(s,c,d,4.5)||(a.x=c,a.y=d),n.cracks>=i.cracks){n.phase=`lost`,n.phaseT=0,e.events.push({e:`lose`}),e.freeze=.5;return}}}a.inv=Math.max(0,a.inv-G);for(let e=o.zones.length-1;e>=0;e--){let t=o.zones[e];t.tele>0?t.tele-=G:t.t-=G,t.t<=0&&o.zones.splice(e,1)}e.dog&&jl(e)}function Al(e){gl(e.me.walker,e.me.x,e.me.y,e.me.h,G),e.me.look+=(1-e.me.look)*.06}function jl(e){let t=e.dog,n=e.me,r=e.st.park;if(t.target<0||r.patches[t.target]?.done){let e=-1,i=1e9;r.patches.forEach((t,r)=>{if(t.done)return;let a=Math.hypot(t.x-n.x,t.y-n.y);a<i&&(i=a,e=r)}),t.target=e,t.sit=!1}let i=n.x+12,a=n.y+6,o=t.target>=0?r.patches[t.target]:null;o&&Math.hypot(o.x-n.x,o.y-n.y)<170&&(i=o.x+6,a=o.y+2);let s=i-t.x,c=a-t.y,l=Math.hypot(s,c);if(t.sit=!!o&&Math.hypot(o.x-t.x,o.y-t.y)<12,l>4){let e=Math.min(70,20+l*1.2),n=t.x+s/l*e*G,i=t.y+c/l*e*G;Sc(r,n,t.y,3)||(t.x=n),Sc(r,t.x,i,3)||(t.y=i),t.h+=gc(t.h,Math.atan2(c,s))*.15}let u=Math.cos(t.h),d=Math.sin(t.h);if(gl(t.front,t.x+u*4,t.y+d*4,t.h,G),gl(t.back,t.x-u*4,t.y-d*4,t.h,G),t.barkCd-=G,t.bark=Math.max(0,t.bark-G),t.barkCd<=0&&e.st.critters.filter(e=>Math.hypot(e.x-t.x,e.y-t.y)<44||Math.hypot(e.x-n.x,e.y-n.y)<26).length){t.barkCd=3.2,t.bark=.4,e.events.push({e:`bark`,x:t.x,y:t.y});for(let n of e.st.critters){let e=n.x-t.x,r=n.y-t.y,i=Math.hypot(e,r)||1;i<54&&(n.kx=e/i*150,n.ky=r/i*150,n.state=`stun`,n.t=.9)}}}function Ml(e){let t=e.run,n=t.draftRng,r=al.filter(e=>(!e.unlock||t.unlocked.includes(e.unlock))&&(e.stack||!t.items.includes(e.id))&&!(e.id===`mutegroups`&&t.items.includes(e.id))),i=[],a=0;for(let t=0;t<3&&r.length;t++){let t=r.filter(t=>!i.includes(t.id)&&!(t.rarity===`cursed`&&(a||e.st.i<1)));if(!t.length)break;let o=fc(n,t,e=>e.rarity===`common`?10:e.rarity===`rare`?4:2.5);o.rarity===`cursed`&&a++,i.push(o.id)}return i}function Nl(e,t){let n=e.run,r=al.find(e=>e.id===t);n.items.push(t),n.stats=sl(n.items),r.active&&(n.active=r.active,n.activeCd=0,n.activeT=0),e.events.push({e:`pick`,id:t}),Sl(e,e.st.i+1)}var Pl=()=>({react:0,seen:0,face:0,pickBias:0,stuck:0,detour:0,lx:0,ly:0,field:null,fieldKey:``}),Fl=4;function Il(e,t,n){let r=Math.ceil(e.w/Fl),i=Math.ceil(e.h/Fl),a=new Int32Array(r*i).fill(-1),o=[],s=new Uint8Array(r*i);for(let t=0;t<i;t++)for(let n=0;n<r;n++)s[t*r+n]=+!Sc(e,(n+.5)*Fl,(t+.5)*Fl,4.5);let c=Math.min(r-1,Math.floor(t/Fl)),l=Math.min(i-1,Math.floor(n/Fl));a[l*r+c]=0,o.push(l*r+c);for(let e=0;e<o.length;e++){let t=o[e],n=t%r,c=t/r|0;for(let[e,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let u=n+e,d=c+l;if(u<0||d<0||u>=r||d>=i)continue;let f=d*r+u;a[f]>=0||!s[f]||(a[f]=a[t]+1,o.push(f))}}return a}function Ll(e,t,n=1){return Rl(e,t,n)}function Rl(e,t,n){let r=e.run,i=e.me,a=e.st.park,o=r.stats;if(r.phase===`draft`)return{mx:0,my:0,look:!1,item:!1,pick:(e.f+t.pickBias)%Math.max(1,r.draft.length)};if(r.phase!==`play`)return{mx:0,my:0,look:!1,item:!1,pick:-1};let s=null,c=1e9;for(let t of e.st.critters){let e=Math.hypot(t.x-i.x,t.y-i.y);(t.state===`tele`||t.state===`dash`||t.state===`lunge`)&&(e*=.6),e<c&&(c=e,s=t)}let l=e.st.critters.filter(e=>Math.hypot(e.x-i.x,e.y-i.y)<60).length,u=!!r.active&&r.activeCd<=0&&(l>=3*n||c<18&&i.inv<=0);s&&c<40?t.seen===s.id?t.react--:(t.seen=s.id,t.react=22+(s.id*7+e.f)%14):t.seen=0;let d=s&&c<40&&t.react<=0&&i.swipeCd<=0?(e.f+s.id)%4==0?-1:s.id:0,f=-1,p=1e9;a.patches.forEach((e,t)=>{if(e.done)return;let n=Math.hypot(e.x-i.x,e.y-i.y);n<p&&(p=n,f=t)});let m=f>=0?a.patches[f]:null,h=!!m&&p<m.r*.6,g=i.fomo<.82&&i.forced<=0;if(s&&c<Math.min(o.range*.75,70)&&g){let e=Math.atan2(s.y-i.y,s.x-i.x);return Math.abs(gc(i.h,e)),{mx:0,my:0,look:!0,item:u,pick:-1,aim:e,dismiss:d}}if(!m)return{mx:0,my:0,look:!1,item:u,pick:-1};if(h)return{mx:0,my:0,look:m.ring||i.fomo<.6&&!!s&&c<90,item:u,pick:-1,dismiss:d};let _=(m.x-i.x)/p,v=(m.y-i.y)/p,y=e.st.i+`:`+f;if(t.fieldKey!==y&&(t.field=Il(a,m.x,m.y),t.fieldKey=y),t.field&&p>14){let n=Math.ceil(a.w/Fl),r=Math.floor(i.x/Fl),o=Math.floor(i.y/Fl),l=1e9,f=0,p=0;for(let e=-2;e<=2;e++)for(let a=-2;a<=2;a++){let s=r+a,c=o+e;if(s<0||c<0||s>=n)continue;let u=t.field[c*n+s];if(u===void 0||u<0)continue;let d=u+Math.hypot(a,e)*.3;d<l&&(l=d,f=(s+.5)*Fl-i.x,p=(c+.5)*Fl-i.y)}let m=Math.hypot(f,p);if(m>.5&&l<1e8){if(_=f/m,v=p/m,Math.hypot(i.x-t.lx,i.y-t.ly)<.2?t.stuck++:t.stuck=Math.max(0,t.stuck-2),t.lx=i.x,t.ly=i.y,t.stuck>25&&(t.detour=22,t.stuck=0,t.face=t.face===1?-1:1),t.detour>0){t.detour--;let e=-v*t.face,n=_*t.face;_=e*.8+_*.2,v=n*.8+v*.2}return{...Vl(e,s,c,_,v,u),dismiss:d}}}if(Math.hypot(i.x-t.lx,i.y-t.ly)<.15?t.stuck++:t.stuck=Math.max(0,t.stuck-1),t.lx=i.x,t.ly=i.y,t.stuck>20&&(t.detour=50,t.stuck=0,t.face=t.face===1?-1:1),t.detour>0||Sc(a,i.x+_*8,i.y+v*8,4.5)){t.detour>0&&t.detour--;let e=t.face||1;for(let t=1;t<=8;t++){let n=e*t*.35,r=_*Math.cos(n)-v*Math.sin(n),o=_*Math.sin(n)+v*Math.cos(n);if(!Sc(a,i.x+r*8,i.y+o*8,4.5)){_=r,v=o;break}}}return{...Vl(e,s,c,_,v,u),dismiss:d}}var zl=!1;function Bl(e){zl=e}function Vl(e,t,n,r,i,a){let o=e.me;if(zl&&o.forced<=0&&o.fomo<.55&&(!t||n>45))return{mx:r,my:i,look:!0,item:a,pick:-1};if(t&&n<40&&(t.state===`tele`||t.state===`dash`)){let e=Math.atan2(o.y-t.y,o.x-t.x)+Math.PI/2;r+=Math.cos(e)*.8,i+=Math.sin(e)*.8}return{mx:r,my:i,look:!1,item:a,pick:-1}}Object.keys(nl);var Hl={up:[`KeyW`,`ArrowUp`],down:[`KeyS`,`ArrowDown`],left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],look:[`Space`],item:[`KeyE`,`ShiftLeft`,`ShiftRight`]},Ul=class{keys=new Set;binds=structuredClone(Hl);stick={id:-1,x0:0,y0:0,dx:0,dy:0};touchLook=!1;touchItem=!1;pick=-1;usedTouch=!1;usedPad=!1;onAny=null;mouse={x:0,y:0,t:-1e9};stickAim=NaN;hitTest=null;dismissId=0;constructor(e){addEventListener(`keydown`,e=>{e.repeat&&this.keys.has(e.code)||(this.keys.add(e.code),this.onAny?.(),[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),(e.code===`Digit1`||e.code===`Numpad1`)&&(this.pick=0),(e.code===`Digit2`||e.code===`Numpad2`)&&(this.pick=1),(e.code===`Digit3`||e.code===`Numpad3`)&&(this.pick=2))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(this.mouse={x:e.clientX,y:e.clientY,t:performance.now()})}),addEventListener(`blur`,()=>this.keys.clear()),e.addEventListener(`pointerdown`,t=>{let n=this.hitTest?.(t.clientX,t.clientY,t.pointerType!==`mouse`)||0;n?(this.dismissId=n,this.onAny?.()):this.stick.id===-1&&(this.usedTouch=t.pointerType===`touch`||this.usedTouch,this.stick={id:t.pointerId,x0:t.clientX,y0:t.clientY,dx:0,dy:0},e.setPointerCapture(t.pointerId),this.onAny?.())}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==this.stick.id)return;let t=e.clientX-this.stick.x0,n=e.clientY-this.stick.y0,r=Math.hypot(t,n);r>46&&(this.stick.x0+=t/r*(r-46),this.stick.y0+=n/r*(r-46)),this.stick.dx=(e.clientX-this.stick.x0)/46,this.stick.dy=(e.clientY-this.stick.y0)/46});let t=e=>{e.pointerId===this.stick.id&&(this.stick={id:-1,x0:0,y0:0,dx:0,dy:0})};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t)}has(e){return e.some(e=>this.keys.has(e))}read(){let e=+!!this.has(this.binds.right)-!!this.has(this.binds.left),t=+!!this.has(this.binds.down)-!!this.has(this.binds.up),n=this.has(this.binds.look)||this.touchLook,r=this.has(this.binds.item)||this.touchItem;this.stick.id!==-1&&(e+=this.stick.dx,t+=this.stick.dy);let i=navigator.getGamepads?navigator.getGamepads():[];for(let a of i){if(!a)continue;let i=a.axes[0]||0,o=a.axes[1]||0;Math.hypot(i,o)>.18&&(e+=i,t+=o,this.usedPad=!0),(a.buttons[0]?.pressed||a.buttons[6]?.pressed||a.buttons[7]?.pressed)&&(n=!0,this.usedPad=!0);let s=a.axes[2]||0,c=a.axes[3]||0;Math.hypot(s,c)>.35?(this.stickAim=Math.atan2(c/Math.sin(Mc),s),this.usedPad=!0):this.stickAim=NaN,(a.buttons[2]?.pressed||a.buttons[1]?.pressed||a.buttons[5]?.pressed)&&(r=!0,this.usedPad=!0),a.buttons[12]?.pressed&&--t,a.buttons[13]?.pressed&&(t+=1),a.buttons[14]?.pressed&&--e,a.buttons[15]?.pressed&&(e+=1)}let a=this.pick;this.pick=-1;let o=this.dismissId;return this.dismissId=0,{mx:e,my:t/Math.sin(Mc),look:n,item:r,pick:a,aim:NaN,dismiss:o}}aimFrom(e,t){if(Number.isFinite(this.stickAim))return this.stickAim;if(performance.now()-this.mouse.t>2500)return NaN;let n=this.mouse.x-e,r=this.mouse.y-t;return Math.hypot(n,r)<18?NaN:Math.atan2(r/Math.sin(Mc),n)}},Wl={ping:V(.6,.18,27),dm:V(.6,.14,252),group:V(.68,.14,350),news:V(.86,.15,98),streak:V(.7,.17,52),invite:V(.56,.15,302),post:V(.85,.1,210)},Gl=[V(.62,.15,132),V(.72,.15,124),V(.52,.12,142)],Kl=[V(.95,.02,95),V(.88,.15,95),V(.76,.1,340)],ql=[V(.95,.03,210),V(.82,.1,215),V(.6,.18,27)],Jl=[1,1,1],Yl=class{parts=[];birds=[];rings=[];fauna=[];people=[];theme=``;leafT=0;r;shake=0;hurt=0;white=0;t=0;calm=!1;constructor(e){this.r=lc(e^119)}reset(e,t){if(this.parts=[],this.rings=[],this.birds=[],this.fauna=[],this.people=[],this.r=lc(t^119),this.theme=e.theme,this.addPeople(e),e.theme===`feed`){for(let t=0;t<12;t++){let t=z(this.r,30,e.w-30),n=z(this.r,30,e.h-30);this.fauna.push({kind:`fly`,mat:`amb`,x:t,y:n,z:6,vx:0,vy:0,vz:0,t:0,hx:t,hy:n,ph:this.r()*mc,gone:!1})}return}let n=e.theme===`plaza`?4:e.theme===`meadow`?2:3;for(let t=0;t<n;t++){let t=z(this.r,40,e.w-40),n=z(this.r,40,e.h-60);if(e.pond&&Math.hypot(t-e.pond.x,n-e.pond.y)<e.pond.rx+10)continue;let r=3+Math.floor(this.r()*5);for(let e=0;e<r;e++)this.birds.push({x:t+z(this.r,-14,14),y:n+z(this.r,-10,10),z:0,h:this.r()*mc,vx:0,vy:0,vz:0,peck:this.r()*3,flying:!1,gone:!1})}}addPeople(e){let[t,n]={plaza:[1,2],park:[2,2],pond:[2,1],meadow:[1,0],feed:[0,3]}[e.theme]||[0,0],r=[`_j1`,`_j2`],i=[`_s1`,`_s2`,`_j1`];for(let n=0;n<t;n++){let t;if(e.paths.length)t=e.paths[n%e.paths.length].pts.map(([e,t])=>[e,t]);else{let n=e.plaza;t=Array.from({length:25},(e,t)=>[n.x+Math.cos(t/24*mc)*(n.rx-8),n.y+Math.sin(t/24*mc)*(n.ry-8)])}let i=pl({...yl,duty:.42,stride:24,lift:3.2,armSwing:.8,bob:.6}),a=Math.floor(this.r()*(t.length-1)),[o,s]=t[a];hl(i,o,s,0),this.people.push({suf:r[n%2],walker:i,route:t,at:a,dir:1,sit:!1,x:o,y:s,h:0,speed:36+this.r()*8})}let a=e.props.filter(e=>e.kind===`bench`);for(let e=0;e<n&&e<a.length;e++){let t=a[Math.floor(this.r()*a.length)];if(this.people.some(e=>e.sit&&Math.hypot(e.x-t.x,e.y-t.y)<4))continue;let n=t.rot+Math.PI/2,r=t.x+Math.cos(n)*1.5+Math.cos(t.rot)*(this.r()-.5)*8,o=t.y+Math.sin(n)*1.5+Math.sin(t.rot)*(this.r()-.5)*8,s=pl(yl);hl(s,r+Math.cos(n)*5,o+Math.sin(n)*5,n),s.crouch=8.5,this.people.push({suf:i[e%3],walker:s,route:[],at:0,dir:1,sit:!0,x:r,y:o,h:n,speed:0})}}transform(e,t,n,r){let i=(e,r,i,a=0,o=0,s=0)=>{if(this.fauna.filter(e=>!e.gone).length>40){let e=this.fauna.find(e=>e.kind===`bfly`&&!e.gone);e&&(e.kind=`bird`,e.vz=30)}this.fauna.push({kind:e,mat:r,x:t,y:n,z:i,vx:a,vy:o,vz:s,t:0,hx:t,hy:n,ph:this.r()*mc,gone:!1})},a={ping:`red`,dm:`blue`,group:`pink`,news:`yellow`,streak:`flame`,invite:`violet`,post:`blue`};if(e===`ping`||e===`invite`||e===`post`)i(`bfly`,a[e],6);else if(e===`dm`){let e=this.r()*mc;i(`bird`,`dog`,8,Math.cos(e)*55,Math.sin(e)*40,34)}else if(e===`news`)for(let e=0;e<3;e++){let t=this.r()*mc;i(`bird`,`dog`,8+e*2,Math.cos(t)*60,Math.sin(t)*45,30+e*6)}else if(e===`streak`)for(let e=0;e<3;e++)i(`fly`,`lamp`,4+e*3);else if(e===`group`){for(let e=0;e<(r?4:9);e++)this.parts.push({x:t,y:n,z:6,vx:(this.r()-.5)*14,vy:(this.r()-.5)*10,vz:8+this.r()*10,life:2.6,max:2.6,col:Jl,size:1,grav:-2,drag:.985});r||i(`bfly`,`pink`,6)}}burst(e,t,n,r,i,a,o,s,c=1,l=60){this.calm&&(r=Math.ceil(r*.45));for(let u=0;u<r;u++){let r=this.r()*mc,u=a*(.35+this.r()*.65);this.parts.push({x:e,y:t,z:n,vx:Math.cos(r)*u,vy:Math.sin(r)*u,vz:o*(.5+this.r()),life:s*(.6+this.r()*.6),max:s,col:i[Math.floor(this.r()*i.length)],size:c,grav:l,drag:.94})}}ring(e,t,n,r,i,a=2){this.rings.push({x:e,y:t,r:a,v:n,life:r,max:r,col:i})}onEvent(e,t){let n=t.me;switch(e.e){case`mute`:{let t=Wl[e.kind];this.burst(e.x,e.y,5,e.small?4:8,[t,Jl],26,34,.5,1,30),this.ring(e.x,e.y,70,.35,Jl),this.transform(e.kind,e.x,e.y,e.small);break}case`swipe`:this.fauna.push({kind:`ghost`,mat:e.kind,x:e.x,y:e.y,z:3,vx:e.dx*260,vy:e.dy*200,vz:20,t:0,hx:e.x,hy:e.y,ph:e.dx>0?1:-1,gone:!1}),e.small||this.ring(e.x,e.y,50,.25,Jl);break;case`hit`:this.burst(n.x,n.y,16,22,ql,46,50,.8,1,120),this.ring(n.x,n.y,110,.3,Wl[e.kind]),this.shake=Math.max(this.shake,1),this.hurt=1;break;case`patch`:this.burst(e.x,e.y,3,34,[...Gl,...Kl],44,70,1,1,110),this.ring(e.x,e.y,95,.55,V(.8,.15,120),6),this.ring(e.x,e.y,60,.7,Jl,3),this.white=.12;break;case`sprout`:this.burst(e.x+z(this.r,-6,6),e.y+z(this.r,-6,6),1,3,Gl,14,26,.45,1,90);break;case`step`:e.grass&&this.burst(e.x,e.y,.5,2,Gl,10,14,.3,1,80);break;case`fomo`:this.ring(n.x,n.y,140,.4,V(.82,.12,215)),this.shake=Math.max(this.shake,.4);break;case`grace`:this.ring(n.x,n.y,90,.5,V(.9,.1,95));break;case`bark`:this.ring(e.x,e.y,120,.35,V(.9,.12,80));break;case`item`:this.ring(n.x,n.y,e.id===`dnd`?220:90,e.id===`dnd`?.4:.6,e.id===`dnd`?V(.7,.14,300):V(.9,.08,215),4),e.id===`dnd`&&(this.shake=Math.max(this.shake,.5));break;case`feedhit`:{let n=t.st.park.feed;if(e.left<=0){this.burst(n[0],n[1],6,60,[V(.5,.02,270),V(.65,.02,270),V(.8,.05,210)],90,30,2.2,2,40),this.shake=Math.max(this.shake,2.2);for(let e=0;e<16;e++)this.fauna.push({kind:`fly`,mat:`lamp`,x:n[0]+(this.r()-.5)*120,y:n[1]+(this.r()-.5)*90,z:6,vx:0,vy:0,vz:0,t:-e*.15,hx:n[0]+(this.r()-.5)*140,hy:n[1]+(this.r()-.5)*100,ph:this.r()*mc,gone:!1})}this.burst(n[0],n[1],40,40,[V(.85,.1,210),Jl,V(.6,.2,27)],70,40,1.2,1,90),this.shake=Math.max(this.shake,1.2),this.white=.25;break}case`clear`:this.white=.35;break;case`lookup`:for(let e of this.birds)!e.flying&&Math.hypot(e.x-n.x,e.y-n.y)<70&&this.flush(e,n.x,n.y)}}flush(e,t,n){let r=Math.atan2(e.y-n,e.x-t)+z(this.r,-.5,.5);e.flying=!0,e.vx=Math.cos(r)*z(this.r,50,80),e.vy=Math.sin(r)*z(this.r,40,60),e.vz=z(this.r,30,45),e.h=r}step(e,t){this.t+=e,this.shake=Math.max(0,this.shake-e*3),this.hurt=Math.max(0,this.hurt-e*2.5),this.white=Math.max(0,this.white-e*2);for(let t=this.parts.length-1;t>=0;t--){let n=this.parts[t];n.life-=e,n.life<=0?this.parts.splice(t,1):(n.vx*=n.drag,n.vy*=n.drag,n.vz-=n.grav*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.z<0&&(n.z=0,n.vz*=-.3,n.vx*=.7,n.vy*=.7))}for(let t=this.rings.length-1;t>=0;t--){let n=this.rings[t];n.life-=e,n.r+=n.v*e,n.life<=0&&this.rings.splice(t,1)}for(let t of this.fauna){if(t.gone)continue;if(t.t+=e,t.ph+=e,t.kind===`ghost`){t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.t>.35&&(t.gone=!0);continue}if(t.kind===`bird`){t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.vz+=12*e,t.z>170&&(t.gone=!0);continue}let n=Math.sin(t.ph*.9+t.hx)*22+Math.sin(t.ph*2.3)*6,r=Math.cos(t.ph*.7+t.hy)*16+Math.sin(t.ph*1.9)*4;t.hx+=Math.sin(t.ph*.13)*e*4,t.hy+=Math.cos(t.ph*.11)*e*3;let i=t.hx+n,a=t.hy+r;t.x+=(i-t.x)*Math.min(1,e*1.6),t.y+=(a-t.y)*Math.min(1,e*1.6),t.z=(t.kind===`fly`?5:9)+Math.sin(t.ph*1.3)*4+Math.min(1,t.t)*4,t.kind===`fly`&&t.mat!==`amb`&&t.t>9&&(t.gone=!0)}this.fauna.length>80&&(this.fauna=this.fauna.filter(e=>!e.gone));for(let t of this.people){if(t.sit)continue;let[n,r]=t.route[t.at],i=n-t.x,a=r-t.y,o=Math.hypot(i,a);o<3?(t.at+=t.dir,(t.at>=t.route.length||t.at<0)&&(t.dir=-t.dir,t.at+=t.dir*2)):(t.x+=i/o*t.speed*e,t.y+=a/o*t.speed*e,t.h+=Math.atan2(Math.sin(Math.atan2(a,i)-t.h),Math.cos(Math.atan2(a,i)-t.h))*.15,gl(t.walker,t.x,t.y,t.h,e))}if(this.theme===`meadow`&&(this.leafT-=e,this.leafT<=0)){this.leafT=.18;let e=[V(.72,.14,60),V(.65,.15,45),V(.8,.13,85)];this.parts.push({x:t.me.x+z(this.r,-150,150),y:t.me.y+z(this.r,-140,60),z:70,vx:z(this.r,6,16),vy:z(this.r,-4,4),vz:-10,life:5,max:5,col:e[Math.floor(this.r()*3)],size:1.5,grav:1.5,drag:.995})}let n=t.me;for(let r of this.birds)if(!r.gone){if(r.flying)r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.vz+=10*e,r.z>160&&(r.gone=!0);else{r.peck-=e,r.peck<0&&(r.peck=z(this.r,.6,2.4),r.h+=z(this.r,-1,1)),Math.hypot(r.x-n.x,r.y-n.y)<26&&n.moving>.2&&this.flush(r,n.x,n.y);for(let e of t.st.critters)if(Math.hypot(r.x-e.x,r.y-e.y)<16){this.flush(r,e.x,e.y);break}}}}},Xl=(e,t,n,r)=>[...V(e,t,n),r],Zl=Xl(.92,.09,85,1);Xl(.62,.2,27,1);var Ql=Xl(.6,.16,302,1),$l=Xl(.82,.17,128,1),eu=Xl(.85,.11,210,1),tu;function nu(e){tu=t=>e.atlas.get(t)}function ru(e,t){let n=e.statics;n.begin();for(let e of t.props)iu(n,e);for(let e of t.fences)for(let t of[3.5,7]){let r=Math.ceil(Math.hypot(e.bx-e.ax,e.by-e.ay));n.limb(tu(`rail`),[e.ax,e.ay,t],[e.bx,e.by,t],r)}n.end()}function iu(e,t){switch(t.kind){case`tree`:e.stack(tu(`tree`+t.v%3),t.x,t.y,0,t.rot);break;case`duck`:case`feed`:break;default:e.stack(tu(t.kind),t.x,t.y,0,t.rot)}}var au=e=>e.me.inv>0&&e.run.phase===`play`&&e.run.hits>0&&e.st.t>1.6&&Math.floor(e.me.inv*12)%2==0?.65:0;function ou(e,t,n,r,i=t.heading,a=0,o=``){let s=t.heading,c=Math.cos(s),l=Math.sin(s),u=1-n;for(let n=0;n<2;n++){let i=t.legs[n];e.stack(tu(`boot`+o),i.sole[0],i.sole[1],i.sole[2],i.rot,r),e.limb(tu(`shin`+o),i.ankle,i.knee,5,r),e.limb(tu(`thigh`+o),i.knee,i.hip,5,r)}let d=tu(`torso`+o),f=t.pelvis[2]-1;for(let n=0;n<d.n;n++){let i=Math.min(1,n/(d.n-3)),o=(u+a*1.1)*i*1.4;e.slice(d,n,t.x+c*o,t.y+l*o,f+n,t.hipsAngle+(t.shouldersAngle-t.hipsAngle)*i,1,r)}let p=[t.x+c*5.4,t.y+l*5.4,f+8.2];for(let i=0;i<2;i++){let s=t.arms[i],d=i?1:-1,f=[p[0]-l*d*1.3,p[1]+c*d*1.3,p[2]],m=[s.hand[0]*n+f[0]*u,s.hand[1]*n+f[1]*u,s.hand[2]*n+f[2]*u];if(i===1&&a>.05){let e=[t.x+c*6-l*3,t.y+l*6+c*3,1.2];m=[m[0]+(e[0]-m[0])*a,m[1]+(e[1]-m[1])*a,m[2]+(e[2]-m[2])*a]}let h=[s.elbow[0]*n+(s.shoulder[0]+c*2-l*d*1.5)*u,s.elbow[1]*n+(s.shoulder[1]+l*2+c*d*1.5)*u,s.elbow[2]*n+(s.shoulder[2]-4.2)*u];e.limb(tu(`arm`+o),s.shoulder,h,4,r),e.limb(tu(`arm`+o),h,m,3,r);let g=[h[0]+(m[0]-h[0])*.85,h[1]+(m[1]-h[1])*.85,h[2]+(m[2]-h[2])*.85];e.limb(tu(`cuffd`+o),g,g,1,r),e.limb(tu(`hand`+o),m,m,1,r)}u>.3?e.stack(tu(`phone`+o),p[0],p[1],p[2],s,r):e.stack(tu(`phone`+o),t.x-l*3.6+c*.5,t.y+c*3.6+l*.5,f+3.5,s+Math.PI/2,r);let m=i-s;m=Math.atan2(Math.sin(m),Math.cos(m));let h=s+Math.max(-1.3,Math.min(1.3,m));e.stack(tu((n>.5?`head_up`:`head_down`)+o),t.x+c*(u*2.6+a*1.2),t.y+l*(u*2.6+a*1.2),f+d.n-u*1.6,h,r)}function su(e,t){let n=t.dog,r=_l(n.front),i=_l(n.back);for(let t of[r,i])for(let r of t.legs){let a=n.sit&&t===i?[r.sole[0],r.sole[1],0]:r.sole;e.stack(tu(`dog_paw`),a[0],a[1],a[2],r.rot),e.limb(tu(`dog_leg`),r.ankle,r.knee,3),e.limb(tu(`dog_leg`),r.knee,r.hip,3)}let a=Math.cos(n.h),o=Math.sin(n.h),s=(r.pelvis[2]+i.pelvis[2])/2-(n.sit?2.5:.6),c=tu(`dog_body`);for(let t=0;t<c.n;t++)e.slice(c,t,n.x,n.y,s-2+t+(n.sit?-t*.25:0),n.h+(n.sit?0:Math.sin(n.front.phase*mc)*.05),1);let l=n.bark>0?1.2:0;e.stack(tu(`dog_head`),n.x+a*7.6,n.y+o*7.6,s+2+l+ +!!n.sit,n.h);let u=Math.sin(t.f*.5)*.9;for(let t=0;t<4;t++)e.slice(tu(`dog_tail`),0,n.x-a*(7+t*1.1)-o*u*t*.5,n.y-o*(7+t*1.1)+a*u*t*.5,s+3+t*.9,0,1)}function cu(e,t,n){nl[t.kind];let r=tu(t.kind===`group`?`group`:t.kind),i=Math.abs(Math.sin(t.ph*Math.PI))*(t.kind===`news`?2:3.4);t.kind===`streak`&&(i=Math.abs(Math.sin(t.ph*Math.PI*2))*1.2),(t.state===`dash`||t.state===`lunge`)&&(i=2),t.kind===`post`&&(i=7+Math.sin(n.f*.3+t.id)*1.2);let a=i,o=t.h;t.born<.45&&(a+=(.45-t.born)*140),t.state===`stun`&&(o+=n.f*.4);let s=0,c=0;t.mute>.05&&(s=Math.sin(n.f*2.3+t.id)*t.mute*1.4,c=Math.cos(n.f*1.9+t.id)*t.mute*1.1);let l=t.state===`tele`?Math.floor(n.f/4)%2?.55:.15:0,u=i<.6&&t.born>.45?.82:1;e.stack(r,t.x+s,t.y+c,a,o,{flash:Math.max(t.mute*.55,l),alpha:1-Math.max(0,t.mute-.75)*2.5},u)}function lu(e,t,n,r){let i=n.st.park.patches[r],a=n.st.park.theme,o=i.ring?`ring`:a===`plaza`?`planter`:`bed`,s=.5+.5*Math.sin(n.f/18+r);e.stack(tu(o),i.x,i.y,0,r*.7,{flash:i.done?0:i.fill*.25}),i.done||(t.glows.disc(i.x,i.y,i.r*2.6,[.25*(.6+.4*s),.5*(.6+.4*s),.12,1]),i.fill>0?t.decals.ring(i.x,i.y,i.r+5,2,i.fill,[...$l.slice(0,3),.95]):t.decals.ring(i.x,i.y,i.r+5,1,1,[...$l.slice(0,3),.35+.25*s],10))}var uu=(e,t)=>{let n=Math.imul(e*374761393+t*668265263,1);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function du(e,t,n,r){let i=t.viewArt,a=Math.max(0,Math.floor((t.cx-i.w/2-8)/4)),o=Math.min(n.gw-1,Math.ceil((t.cx+i.w/2+8)/4)),s=Math.max(0,Math.floor((t.cy-i.h/2-20)/4)),c=Math.min(n.gh-1,Math.ceil((t.cy+i.h/2+30)/4)),l=[tu(`tuft0`),tu(`tuft1`),tu(`tuft2`)];for(let t=s;t<=c;t++)for(let i=a;i<=o;i++){let a=n.grid[t*n.gw+i];if(a<150)continue;let o=uu(i,t);if(o>.3)continue;let s=l[Math.floor(o*10)%3],c=i*4+.5+o*9%3,u=t*4+.5+o*37%3,d=Math.min(1,(a-150)/90),f=Math.sin(r*1.7+c*.21+u*.13)*.6;for(let t=0;t<s.n&&!(t>d*s.n);t++)e.slice(s,t,c+f*t*.35,u,t,o*6.28,1,{noShadow:!0})}}function fu(e,t,n,r,i=!1){let a=e.dyn,o=t.me,s=t.st.park,c=t.st,l=t.run;a.begin(),e.decals.begin(),e.glows.begin(),du(a,e,s,r);for(let n=0;n<s.patches.length;n++)lu(a,e,t,n);!i&&o.look>.05&&l.phase===`play`&&e.decals.cone(o.x,o.y,o.gaze,l.stats.range,l.stats.cone,o.look*.9,[...Zl.slice(0,3),.55]);for(let t of c.zones)t.kind===`meeting`?t.tele>0?(e.decals.ring(t.x,t.y,t.r,2,1-t.tele/1.1,Ql),e.decals.ring(t.x,t.y,t.r,1,1,[...Ql.slice(0,3),.4],16)):(e.decals.disc(t.x,t.y,t.r*2.2,[...Ql.slice(0,3),.35]),e.decals.ring(t.x,t.y,t.r,2,t.t/3.2,Ql)):(a.stack(tu(`blanket`),t.x,t.y,0,.3,{noShadow:!0}),e.decals.ring(t.x,t.y,t.r+2,1,t.t/8,Zl,0));for(let n of c.critters){if(cu(a,n,t),n.state===`tele`&&(n.kind===`dm`||n.kind===`streak`||n.kind===`post`)){let r=Math.atan2(n.ty-n.y,n.tx-n.x),i=Math.hypot(n.tx-n.x,n.ty-n.y)+12;e.decals.line(n.x,n.y,r,n.kind===`post`?260:i,3,[...Wl[n.kind],.85],5,t.f*.6)}n.mute>.02&&e.decals.ring(n.x,n.y,nl[n.kind].size+5,2,n.mute,Zl),n.born<.45&&e.decals.ring(n.x,n.y,6+(.45-n.born)*20,1,1,[...Wl[n.kind],.7])}if(s.feed){let[n,r]=s.feed,i=tu(`feed`),o=c.feedHp,u=Math.floor(t.f/5),d=4-o,f=[50,38,26,14],p=o<=0?l.phase===`play`?0:l.phaseT:0,m=e=>{let t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};for(let e=0;e<i.n;e++){let s=e;e>=5&&e<50&&(s=5+(e-5+(o>0?u:0))%45);let c=0,l=0,h=e,g=0,_;for(let t=0;t<Math.min(d,4);t++)e>f[t]&&(c+=t%2?1.6:-1.6,l+=t%2?-.8:.8);for(let t=0;t<Math.min(d,4);t++)Math.abs(e-f[t])<=.5&&(_=[.3,.3,.36]);if(o<=0){let t=p-(61-e)*.014;if(t>0){let n=e*.12+m(e)*3;h=Math.max(n,e-80*t*t);let r=Math.min(t,.9);c+=(m(e)-.5)*70*r,l+=(m(e+7)-.3)*40*r,g=(m(e+3)-.5)*3*r}}a.slice(i,s,n+c,r+l,h,g,1,{tint:_,flash:o>0&&o<4&&t.f%40<3?.25:0})}let h=62-d*12;o>0&&a.stack(tu(`badgeBall`),n+13+d*.8,r+1,h+2+Math.sin(t.f/14)*1.5,0),o>0&&e.glows.disc(n,r+20,110,[.05,.12,.2,1])}for(let e of s.props)if(e.kind===`duck`){let n=e.rot+t.f*.004;Math.cos(n)*.12*t.f%1,a.stack(tu(`duck`),e.x+Math.cos(e.rot+t.f*.003)*6,e.y+Math.sin(e.rot+t.f*.003)*4,-1.2+Math.sin(t.f*.05+e.v)*.4,e.rot+t.f*.003+Math.PI/2,{noShadow:!0})}let u=s.theme===`feed`?1:s.theme===`meadow`?.35:0;if(u>0)for(let t of s.props)t.kind===`lamp`&&(e.glows.disc(t.x,t.y,54,[.32*u,.22*u,.08*u,1]),e.glows.disc(t.x,t.y,10,[.5*u,.4*u,.2*u,1],21.5));t.dog&&su(a,t),ou(a,_l(o.walker),o.look,{flash:au(t)},o.gaze,o.kneel),o.look<.6&&e.glows.disc(o.x+Math.cos(o.h)*7,o.y+Math.sin(o.h)*7,26,[.05*(1-o.look),.16*(1-o.look),.22*(1-o.look),1]),l.active===`airplane`&&l.activeT>0&&e.decals.ring(o.x,o.y,16,1,1,eu,12);for(let e of n.birds){if(e.gone)continue;let t=e.flying?e.z+Math.abs(Math.sin(n.t*18+e.x))*1.2:e.peck<.2?-.5:0;a.stack(tu(`pigeon`),e.x,e.y,t,e.h,{noShadow:e.flying&&e.z>40})}for(let t of n.people){let n=_l(t.walker);ou(a,n,+!t.sit,{},t.h,0,t.suf),t.sit&&s.theme===`feed`&&e.glows.disc(n.x+Math.cos(t.h)*5,n.y+Math.sin(t.h)*5,14,[.06,.16,.24,1],10)}for(let t of n.fauna)if(!t.gone){if(t.kind===`ghost`)a.stack(tu(t.mat),t.x,t.y,t.z,t.ph*t.t*14,{alpha:Math.max(0,1-t.t/.35),flash:.5,noShadow:!0});else if(t.kind===`bfly`){let e=Math.sin(t.ph*26)>-.2,n=Math.atan2(Math.cos(t.ph*.7+t.hy),Math.sin(t.ph*.9+t.hx))+Math.PI/2;a.stack(tu((e?`bfly_open_`:`bfly_shut_`)+t.mat),t.x,t.y,t.z,n,{noShadow:!1})}else if(t.kind===`bird`)a.stack(tu(Math.sin(t.ph*30)>0?`bird_up`:`bird_down`),t.x,t.y,t.z,Math.atan2(t.vy,t.vx),{noShadow:t.z>60});else{let n=.55+.45*Math.sin(t.ph*5);a.dot(tu(`white`),t.x,t.y,t.z,1,[1,.95,.55],{noShadow:!0}),e.glows.disc(t.x,t.y,9,[.35*n,.3*n,.08*n,1],t.z)}}let d=tu(`white`);for(let e of n.parts)a.dot(d,e.x,e.y,e.z,e.size,e.col,{alpha:Math.min(1,e.life/e.max*2),noShadow:e.z>30});for(let t of n.rings)e.decals.ring(t.x,t.y,t.r,1.5,1,[...t.col,Math.min(1,t.life/t.max*1.5)]);a.end(),e.decals.end(),e.glows.end()}var pu=`touch-grass-v1`,mu={music:.7,sfx:.85,shake:!0,speed:1,longTele:!1,lookKey:`Space`,itemKey:`KeyE`},hu=()=>({best:0,runs:0,wins:0,day:1,grass:0,muted:0,reached:0,unlocked:[],daily:null,settings:{...mu},seenHelp:!1});function gu(){try{let e=localStorage.getItem(pu);if(!e)return hu();let t={...hu(),...JSON.parse(e)};return t.settings={...mu,...t.settings},t}catch{return hu()}}function _u(e){try{localStorage.setItem(pu,JSON.stringify(e))}catch{}}function vu(e,t){e.runs++,e.grass+=t.touched,e.muted+=t.muted,e.reached=Math.max(e.reached,t.stage),t.won&&(e.wins++,e.day=Math.min(9,e.day+1)),t.daily||(e.best=Math.max(e.best,Math.round(t.minutes))),t.daily&&(!e.daily||e.daily.date!==t.date||e.daily.minutes<t.minutes)&&(e.daily={date:t.date,minutes:Math.round(t.minutes)});let n=new Set(e.unlocked),r=[],i=(t,i)=>{i&&!n.has(t)&&(e.unlocked.push(t),r.push(t))};return i(`stage2`,e.reached>=1),i(`stage3`,e.reached>=2),i(`stage4`,e.reached>=3),i(`grass25`,e.grass>=25),i(`mute100`,e.muted>=100),i(`win1`,e.wins>=1),_u(e),r}var yu=e=>ol.find(t=>t.id===e)?.line||e,bu=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`},xu={k:`#1d1b26`,w:`#fbf6ec`,r:`#e5483b`,R:`#a8302a`,g:`#6fbf3f`,G:`#3d7f34`,y:`#f2c75c`,Y:`#c9962c`,o:`#e9813f`,b:`#4d7fd6`,B:`#2c4f9a`,c:`#8fe2ff`,C:`#3fa6c9`,p:`#ef8fb4`,v:`#8d5ad8`,n:`#9a6a43`,N:`#5c3d27`,s:`#e8b393`,t:`#d8c39a`,e:`#8a8f9c`,E:`#555a67`},Su={sunglasses:[`............`,`............`,`............`,`kkkkkkkkkkkk`,`kBBBBkkBBBBk`,`kBccBkkBccBk`,`kBBBBk.kBBBB`,`.kBBk...kBBk`,`..kk.....kk.`,`............`,`............`,`............`],flip:[`...kkkkkk...`,`...kEEEEk...`,`...kcccck...`,`...kcccck...`,`...kEEEEk...`,`..kkkkkkkk..`,`..keeeeeek..`,`..kewewewk..`,`..keeeeeek..`,`..kewewewk..`,`..keeeeeek..`,`..kkkkkkkk..`],dog:[`............`,`.nn......nn.`,`.Nnn....nnN.`,`.Nnnnnnnnnn.`,`..nnknnknn..`,`..nnnnnnnn..`,`..nnnwwnnn..`,`...nnkknn...`,`...nwrrwn...`,`....wwww....`,`............`,`............`],airplane:[`.....kk.....`,`.....kck....`,`.....kck....`,`....kccck...`,`kkkkkccckkkk`,`kcccccccccck`,`.kkkkcckkkk.`,`.....cck....`,`....kccck...`,`...kkkkkkk..`,`............`,`............`],dnd:[`...kkkkkk...`,`..kvvvvvvk..`,`.kvvvvvvvvk.`,`kvvvwwvvvvvk`,`kvvwwvvvvvvk`,`kvvwwvvvvvvk`,`kvvwwvvvvvvk`,`kvvvwwvvvvvk`,`.kvvvwwwvvk.`,`..kvvvvvvk..`,`...kkkkkk...`,`............`],blanket:[`............`,`kkkkkkkkkkkk`,`krrwwrrwwrrk`,`krrwwrrwwrrk`,`kwwrrwwrrwwk`,`kwwrrwwrrwwk`,`krrwwrrwwrrk`,`krrwwrrwwrrk`,`kwwrrwwrrwwk`,`kkkkkkkkkkkk`,`............`,`............`],barefoot:[`............`,`..s.s.s.....`,`.sssss......`,`.ssssss.....`,`.ssssss.....`,`..sssss.....`,`..sssss.....`,`...ssss.....`,`...ssss.....`,`gGgGgGgGgGgG`,`GgGgGgGgGgGg`,`............`],earbuds:[`............`,`..kkk..kkk..`,`.kwwwk.kwwwk`,`.kwwwk.kwwwk`,`..kwk...kwk.`,`..kwk...kwk.`,`..kwk...kwk.`,`..kkk...kkk.`,`............`,`..y.....y...`,`.yyy...yyy..`,`..y.....y...`],bike:[`............`,`.......kk...`,`......k.....`,`..kkkkkk....`,`...k...kk...`,`..kk...k.k..`,`.kEEk.kEEk..`,`kE..EkE..Ek.`,`kE..EkE..Ek.`,`.kEEk..kEEk.`,`..kk....kk..`,`............`],protector:[`..kkkkkkkk..`,`..kccccwck..`,`..kcccwcck..`,`..kccwccck..`,`..kcwcccck..`,`..kwccccck..`,`..kccccwck..`,`..kcccwcck..`,`..kccwccck..`,`..kcccccck..`,`..kkkkkkkk..`,`............`],hat:[`............`,`............`,`....kkkk....`,`...kyyyyk...`,`...kyyyyk...`,`...krrrrk...`,`kkkkyyyykkkk`,`kyyyyyyyyyyk`,`.kkkkkkkkkk.`,`............`,`............`,`............`],thumb:[`............`,`.....g......`,`....gGg.....`,`...gG.Gg....`,`....gGg.....`,`.....G......`,`..ssssG.....`,`.sssssss....`,`.sssssss....`,`..ssssss....`,`...ssss.....`,`............`],harder:[`............`,`..g..g..g...`,`.gG.gGg.gG..`,`.Gg.GgG.Gg..`,`gGgGgGgGgGg.`,`GgGgGgGgGgG.`,`..ssss......`,`.ssssss.....`,`.ssssss.....`,`..ssss......`,`............`,`............`],grayscale:[`..kkkkkkkk..`,`..kEEEEEEk..`,`..kwwwwwwk..`,`..keeeeeek..`,`..kEEEEEEk..`,`..kkkkkkkk..`,`..kwwwwwwk..`,`..keeeeeek..`,`..kEEEEEEk..`,`..kkkkkkkk..`,`............`,`............`],battery:[`............`,`............`,`kkkkkkkkkk..`,`kr.......k..`,`kr.......kk.`,`kr.......kk.`,`kr.......kk.`,`kr.......k..`,`kkkkkkkkkk..`,`............`,`............`,`............`],mutegroups:[`............`,`.kkkkkk.....`,`kppppppk....`,`kppppppk.kk.`,`kppppppkkppk`,`.kkpkkkkpppk`,`...k..kppppk`,`.......kkpk.`,`.r.......k..`,`..r.........`,`...r........`,`............`],unsub:[`............`,`.kkkkkkkkkk.`,`.kwwwwwwwwk.`,`.kkwwwwwwkk.`,`.kwkwwwwkwk.`,`.kwwkkkkwwk.`,`.kwwwwwwwwk.`,`.kkkkkkkkkk.`,`.....r...r..`,`......r.r...`,`.......r....`,`......r.r...`],watch:[`....kkkk....`,`....kEEk....`,`...kkkkkk...`,`..kkccccck..`,`..kcckcccck.`,`..kcckkkcck.`,`..kccccccck.`,`..kkccccckk.`,`...kkkkkk...`,`....kEEk....`,`....kkkk....`,`............`],kite:[`.....r......`,`....rrr.....`,`...rrwrr....`,`..rrrwrrr...`,`.rrrrwrrrr..`,`..bbbwbbb...`,`...bbwbb....`,`....bwb.....`,`.....b......`,`.....k......`,`......k.....`,`.......k....`],breath:[`............`,`..cc........`,`.c..c.......`,`....c..ccc..`,`...c..c...c.`,`..c.......c.`,`.cccccccc.c.`,`.........c..`,`..cccccc....`,`........c...`,`.......c....`,`............`],binoculars:[`............`,`..kk....kk..`,`.kEEk..kEEk.`,`.kEEkkkkEEk.`,`kEEEEkkEEEEk`,`kEEEEkkEEEEk`,`kcccEkkEccck`,`kccccEEcccck`,`kcccck.kccck`,`.kkkk..kkkk.`,`............`,`............`],golden:[`.....y......`,`..y..y..y...`,`...y.y.y....`,`....yyy.....`,`yyyyyYyyyyy.`,`....yyy.....`,`...y.y.y....`,`..y..y..y...`,`.....y......`,`oooooooooooo`,`YYYYYYYYYYYY`,`............`],doom:[`..kkkkkkkk..`,`..kccccccck.`,`..kcrrrrcck.`,`..kcrwwrcck.`,`..kcrrrrcck.`,`..kcccccck..`,`..kcrrrrcck.`,`..kcrwwrcck.`,`..kcrrrrcck.`,`..kcccccck..`,`..kkkkkkkk..`,`............`],receipts:[`............`,`..kkkkkkkk..`,`..kwwwwwwk..`,`..kwbwbwwk..`,`..kwwwwwwk..`,`..kwbwbwwk..`,`..kwwwwwwk..`,`..kkkkkkkk..`,`...b.b......`,`..b.b.......`,`............`,`............`],app_ping:[`............`,`..rrrrrrrr..`,`.rrrrrrrrrr.`,`.rrrrwwrrrr.`,`.rrrrwwrrrr.`,`.rrrrwwrrrr.`,`.rrrrwwrrrr.`,`.rrrrrrrrrr.`,`.rrrrwwrrrr.`,`.rrrrrrrrrr.`,`..rrrrrrrr..`,`............`],app_dm:[`............`,`..bbbbbbbb..`,`.bbbbbbbbbb.`,`.bwwwwwwwwb.`,`.bwwwwwwwwb.`,`.bwwwwwwwwb.`,`.bbwwwwwwbb.`,`.bbbwbbbbbb.`,`.bbwbbbbbbb.`,`.bbbbbbbbbb.`,`..bbbbbbbb..`,`............`],app_group:[`............`,`..pppppppp..`,`.pppppppppp.`,`.pwwwppwwwp.`,`.pwwwppwwwp.`,`.pppppppppp.`,`.pwwwwwwwwp.`,`.pwwwwwwwwp.`,`.pppppppppp.`,`.pppppppppp.`,`..pppppppp..`,`............`],app_news:[`............`,`..yyyyyyyy..`,`.yyyyyyyyyy.`,`.ykkkkkkkky.`,`.yyyyyyyyyy.`,`.ykkykkkkky.`,`.ykkyyyyyyy.`,`.ykkykkkkky.`,`.yyyyyyyyyy.`,`.yyyyyyyyyy.`,`..yyyyyyyy..`,`............`],app_streak:[`............`,`..oooooooo..`,`.oooooyoooo.`,`.oooooyyooo.`,`.ooooyyyooo.`,`.oooyywyyoo.`,`.oooywwwyoo.`,`.oooywwwyoo.`,`.ooooyyyooo.`,`.oooooooooo.`,`..oooooooo..`,`............`],app_invite:[`............`,`..vvvvvvvv..`,`.vvkvvvvkvv.`,`.vwwwwwwwwv.`,`.vwwwwwwwwv.`,`.vwwkkwwwwv.`,`.vwwkkwwwwv.`,`.vwwwwwwwwv.`,`.vwwwwwwwwv.`,`.vvvvvvvvvv.`,`..vvvvvvvv..`,`............`],heart:[`............`,`..kk...kk...`,`.kwwk.kwwk..`,`kwwwwkwwwwk.`,`kwwwwwwwwwk.`,`kwwwwwwwwwk.`,`.kwwwwwwwk..`,`..kwwwwwk...`,`...kwwwk....`,`....kwk.....`,`.....k......`,`............`],chat:[`............`,`..kkkkkkk...`,`.kwwwwwwwk..`,`kwwwwwwwwwk.`,`kwwwwwwwwwk.`,`kwwwwwwwwwk.`,`.kwwwwwwwk..`,`..kkkwkkk...`,`....kwk.....`,`....kk......`,`............`,`............`],share:[`............`,`......k.....`,`......kk....`,`kkkkkkwwk...`,`kwwwwwwwwk..`,`kwwwwwwwwwk.`,`kwwwwwwwwk..`,`kkkkkkwwk...`,`......kk....`,`......k.....`,`............`,`............`],grass:[`............`,`............`,`....g...g...`,`.g..gG.gG.g.`,`.gG.Gg.Gg.G.`,`.Gg.gGgGg.g.`,`gGgGgGgGgGgG`,`GgGgGgGgGgGg`,`nNnNnNnNnNnN`,`............`,`............`,`............`]};function Cu(e,t=3){let n=Su[e]||Su.grass,r=``;return n.forEach((e,t)=>{for(let n=0;n<12;n++){let i=xu[e[n]];i&&(r+=`<rect x="${n}" y="${t}" width="1.02" height="1.02" fill="${i}"/>`)}}),`<svg class="px-icon" width="${12*t}" height="${12*t}" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`}var wu={ping:{app:`notifications`,lines:[`someone liked a photo of yours from 2019`,`you have 3 new followers`,`your screen time was up 14% last week`,`storage almost full`,`a software update is ready`,`you were mentioned in a comment`,`someone viewed your profile`,`your order has shipped`,`reminder: drink water`,`new login from a device you might recognise`]},dm:{app:`messages`,lines:[`mum: call me when you can`,`hey u up`,`can you look at something real quick`,`sam: did you see this??`,`unknown number: is this your car`,`jo: are we still on for later`,`dad: what is the wifi password`,`kai: lol`]},group:{app:`group chat`,lines:[`the group chat (14)`,`family: 9 new messages`,`fantasy league: 22 new`,`work drinks?? (31)`,`book club (we never read)`]},news:{app:`breaking`,lines:[`experts react to other experts`,`developing story, more to follow`,`a thing happened, here is how to feel about it`,`live: the situation is evolving`,`what this means for you (nothing)`]},streak:{app:`streaks`,lines:[`your 340 day streak ends in 2 hours`,`practise now or lose your streak`,`you missed a day. it’s fine. it’s not fine`,`keep the streak alive`,`your streak is about to go out`]},post:{app:`the feed`,lines:[`a post you have to see`]},invite:{app:`calendar`,lines:[`invite: sync about the sync`,`meeting moved to right now`,`quick call? (45 min)`,`invite: q3 alignment (optional, mandatory)`,`can we push this to a quick chat`,`invite: catch up re: catch up`]}},Tu=[`touch five patches of grass. the planters count.`,`touch six patches of grass. the lawns help.`,`touch six. the dog run is open.`,`touch seven before the sun goes.`,`the feed. stand in the rings and look up.`],Eu=[`you’ve been doomscrolling for six hours.`,`you looked up. eventually.`,`the phone won this one.`,`it’s been a long day of nothing.`],Du=`you touched grass.`,Ou=`made by hammer with loktar’s sprite-stack-animation kit and the pixelfx effects by patch and hugo duprez`,ku=[[`@trend.daily`,`you won’t believe what this sandwich did`],[`@fit.guru`,`day 312 of telling you to hydrate`],[`@cat.content`,`he did it again`],[`@news.now`,`experts are worried about experts`],[`@your.ex`,`new profile picture`],[`@sponsored`,`limited time only. only today. ends never`],[`@lifehacks`,`fold your shirts like this (you won’t)`],[`@park.official`,`it’s a nice day out btw`],[`@crypto.bro`,`still early`],[`@asmr`,`45 minutes of grass sounds`],[`@mum`,`shared a video: dogs that look like soup`],[`@ai.slop`,`a cat with eleven fingers playing jazz`]];async function Au(e){let t=new Image;return t.src=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(e.replace(`<svg `,`<svg xmlns="http://www.w3.org/2000/svg" `)),await t.decode(),t}async function ju(e){let t=e.run,n=t.phase===`won`;await document.fonts.load(`700 80px "Pixelify Sans"`);let r=1080,i=1350,a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`);o.imageSmoothingEnabled=!1,o.fillStyle=`#183524`,o.fillRect(0,0,r,i),o.fillStyle=`#2e5e3e`,o.fillRect(36,36,1008,1278);let s=await Au(Cu(`grass`,1)),c=await Au(Cu(`grass`,1).replace(/#6fbf3f|#3d7f34|#9a6a43|#5c3d27/g,`#4b6b55`));for(let e=0;e<12;e++)o.drawImage(e<Math.min(12,t.touchedTotal)?s:c,72+e*80,1140,72,72);let l=window.__snap;if(l&&l.width){let e=Math.min(l.width,l.height*440/330),t=e*330/440;o.fillStyle=`#f1ead2`,o.fillRect(552,458,464,354),o.drawImage(l,(l.width-e)/2,(l.height-t)/2,e,t,564,470,440,330)}o.fillStyle=`#f1ead2`,o.font=`700 132px "Pixelify Sans"`,o.textBaseline=`top`,o.fillText(`touch`,80,90),o.fillStyle=`#9bd35a`,o.fillText(`grass`,80,210),o.fillStyle=`#f1ead2`,o.font=`500 44px "Pixelify Sans"`,o.fillText(n?`day ${t.day}: the whole day outside`:`got as far as ${rl[e.st.i].title}`,84,380),o.fillStyle=`#f2c75c`,o.font=`700 `+(String(Math.round(t.minutes)).length>3?190:240)+`px "Pixelify Sans"`,o.fillText(String(Math.round(t.minutes)),76,470),o.fillStyle=`#f1ead2`,o.font=`500 50px "Pixelify Sans"`,o.fillText(`minutes outside`,86,740),o.font=`500 40px "Pixelify Sans"`,[`grass touched: ${t.touchedTotal}`,`notifications muted: ${t.muted}`,`looked up for ${Math.round(t.lookTime)} s`].forEach((e,t)=>o.fillText(e,86,840+t*58));let u=86;for(let e of t.items.slice(0,9))al.find(t=>t.id===e)&&(o.drawImage(await Au(Cu(e,1)),u,1030,60,60),u+=74);return o.fillStyle=`rgba(241,234,210,.7)`,o.font=`500 34px "Pixelify Sans"`,o.fillText(t.daily?`today’s park  •  hammer.ad`:`hammer.ad`,86,1232),a}async function Mu(e){let t=await ju(e),n=await new Promise(e=>t.toBlob(e,`image/png`));if(!n)return;let r=new File([n],`touch-grass.png`,{type:`image/png`}),i=navigator;if(i.canShare&&i.canShare({files:[r]}))try{await i.share({files:[r],title:`touch grass`,text:`${Math.round(e.run.minutes)} minutes outside`});return}catch{}let a=document.createElement(`a`);a.href=URL.createObjectURL(n),a.download=`touch-grass.png`,a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),4e3)}var Nu=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild},Pu=[`M30 8 L24 22 L28 31 L19 44 M24 22 L13 18 M28 31 L38 36 L44 52`,`M6 70 L17 62 L22 71 L34 66 L41 74 M17 62 L14 50 M34 66 L37 56 L50 49`,`M44 96 L36 84 L40 76 L30 71 L27 58 M36 84 L22 90 L14 99 M40 76 L50 80`,`M10 30 L20 37 L26 49 L22 60 M20 37 L30 38 M5 92 L15 86 L25 96`],Fu=e=>e.replace(/^Key/,``).replace(/^Digit/,``).replace(`Space`,`space`).replace(`ShiftLeft`,`shift`).replace(`ShiftRight`,`shift`).replace(`Arrow`,``).toLowerCase(),Iu=class{on;root;hud;overlay=null;el={};last={};bannerQ=[];bannerCd=0;hintDone=!1;arrows=[];mode=`none`;calm=!1;constructor(e,t){this.on=t,this.root=e,this.hud=Nu(`<div class="hud off">
      <div class="sign"><div class="where"></div><div class="tufts"></div><div class="minutes"><b>0</b>minutes outside</div></div>
      <div class="phone"><div class="glass"><div class="bar"><span class="clk"></span><span>5G</span></div>
        <div class="unread"><span class="un">0</span><small>unread</small></div>
        <svg class="cracks" viewBox="0 0 54 102" preserveAspectRatio="none">${Pu.map(e=>`<path d="${e}"/>`).join(``)}</svg></div></div>
      <div class="feedui"><div class="fbar"><span class="fclk"></span><span>●●● 5G</span></div>
        <div class="fside"><span>${Cu(`heart`,2)}<b class="fl">12.4k</b></span><span>${Cu(`chat`,2)}<b>381</b></span><span>${Cu(`share`,2)}<b>share</b></span></div>
        <div class="fcap"><b class="fu"></b><span class="ft"></span></div><div class="fprog"><i></i></div></div>
      <div class="banners"></div>
      <svg class="fomo" viewBox="0 0 54 20"><path class="bg" d="M4 18 A23 14 0 0 1 50 18"/><path class="fg" d="M4 18 A23 14 0 0 1 50 18" pathLength="100" stroke-dasharray="0 100"/></svg>
      <div class="item" hidden><div class="slot"><span class="ii"></span><div class="cd"></div></div><div class="k"><b class="kk">e</b> to use</div></div>
      <div class="stickvis"><i></i></div>
      <div class="touch">
        <button class="tbtn look" aria-label="look up">look<br>up</button>
        <button class="tbtn use" aria-label="use item" hidden>use</button>
        <button class="tbtn pause" aria-label="pause">II</button>
      </div>
    </div>`),e.appendChild(this.hud);for(let e of[`where`,`tufts`,`minutes`,`phone`,`clk`,`un`,`banners`,`fomo`,`item`,`ii`,`cd`,`kk`,`stickvis`])this.el[e]=this.hud.querySelector(`.`+e);let n=this.hud.querySelector(`.tbtn.look`),r=this.hud.querySelector(`.tbtn.use`);this.el.tlook=n,this.el.tuse=r;let i=(e,t)=>{e.addEventListener(`pointerdown`,n=>{n.preventDefault(),n.stopPropagation(),e.setPointerCapture(n.pointerId),e.classList.add(`held`),t(!0)});let n=()=>{e.classList.remove(`held`),t(!1)};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`lostpointercapture`,n)};i(n,e=>t.lookTouch(e)),i(r,e=>t.itemTouch(e)),this.hud.querySelector(`.tbtn.pause`).addEventListener(`pointerdown`,e=>{e.stopPropagation(),t.pause()})}show(e,t,n=`overlay dim`){this.clear();let r=Nu(`<div class="${n}"></div>`);return r.appendChild(e),this.root.appendChild(r),this.overlay=r,this.mode=t,r.querySelector(`.btn.go, .card, button`)?.focus({preventScroll:!0}),r}clear(){this.overlay?.remove(),this.overlay=null,this.mode=`none`}setHud(e){this.hud.classList.toggle(`off`,!e),e||this.phoneFrame(0,0,0,0,0)}title(e){let t=e.runs?`best: <b>${e.best}</b> minutes outside${e.wins?` &nbsp;&nbsp; days outside: <b>${e.wins}</b>`:``}`:`every run is a new park. every park has a little grass.`,n=e.daily&&e.daily.date===bu()?` (today: ${e.daily.minutes})`:``,r=Nu(`<div class="title">
      <h1>touch <span>grass</span></h1>
      <div class="sub">look up from your phone long enough to find some.</div>
      <div class="btns">
        <button class="btn go" data-a="start">go outside${e.day>1?`, day ${e.day}`:``}</button>
        <button class="btn" data-a="daily">today’s park${n}</button>
        <button class="btn small" data-a="settings">settings</button>
      </div>
      <div class="record">${t}</div>
    </div>`);this.show(r,`title`,`overlay titlewrap`).appendChild(Nu(`<div class="credit">${Ou}</div>`)),r.querySelector(`[data-a=start]`).addEventListener(`click`,()=>this.on.start(!1)),r.querySelector(`[data-a=daily]`).addEventListener(`click`,()=>this.on.start(!0)),r.querySelector(`[data-a=settings]`).addEventListener(`click`,()=>this.settings(e,!0))}stageCard(e){let t=rl[e],n=Nu(`<div class="stagecard"><div class="plate"><div class="n">${e<4?`park ${e+1} of 4`:`last stop`}</div><h2>${t.title}</h2><div class="clock">${t.clock}</div></div><p>${Tu[e]}</p></div>`);this.show(n,`stage`,`overlay pass cardwrap`);let r=this.overlay;setTimeout(()=>{this.overlay===r&&this.clear()},2600)}draft(e){let t=e.run.draft,n=rl[e.st.i+1],r=t.map((e,t)=>{let n=al.find(t=>t.id===e),r=n.active?`use it with `+Fu(this.last.itemKey||`KeyE`):n.rarity===`cursed`?`a bad idea`:n.rarity===`rare`?`rare`:``;return`<button class="card ${n.rarity}" data-i="${t}"><span class="key">${t+1}</span><span class="ib">${Cu(e,4)}</span><span class="tx"><h3>${n.name}</h3><p>${n.line}</p>${r?`<span class="tag">${r}</span>`:``}</span></button>`}).join(``),i=e.run.items.length?`<div class="carry">${e.run.items.map(e=>`<span class="ib" title="${al.find(t=>t.id===e)?.name}">${Cu(e,2)}</span>`).join(``)}</div>`:``,a=Nu(`<div class="draft"><h2>on the way to ${n.title}</h2><div class="lead">take one thing with you.</div><div class="cards">${r}</div>${i}</div>`);this.show(a,`draft`),a.querySelectorAll(`.card`).forEach(e=>e.addEventListener(`click`,()=>this.on.pick(Number(e.dataset.i))))}result(e,t,n,r){let i=e.run,a=i.phase===`won`,o=a?Du:Eu[i.seed%Eu.length],s=rl[e.st.i],c=[[`grass touched`,i.touchedTotal],[`notifications muted`,i.muted],[`time spent looking up`,`${Math.round(i.lookTime)} s`],[`made it to`,a?`the end of the day`:s.title],[`things carried`,i.items.length||`nothing`]],l=Nu(`<div class="report ${a?`win`:``}">
      <div class="top"><span>${a?`day `+i.day+`, done`:`screen time report`}</span><span>${i.daily?`today’s park`:s.clock}</span></div>
      <h2>${a?o:`screen time: 6 hrs`}</h2><div class="why">${a?`the whole day, outside. the phone can wait.`:o}</div>
      <div class="big">${Math.round(i.minutes)}<small>minutes outside</small></div>
      ${r?`<div class="best">a new best</div>`:``}
      <div class="rows">${c.map(([e,t])=>`<div class="row"><span>${e}</span><b>${t}</b></div>`).join(``)}</div>
      ${n.map(e=>`<div class="new">new in the park: ${al.find(t=>t.unlock===e)?.name||e} (for ${yu(e)})</div>`).join(``)}
      <div class="btns"><button class="btn go" data-a="again">go again</button><button class="btn" data-a="share">share</button><button class="btn" data-a="title">leave</button></div>
    </div>`);this.show(l,`result`),l.querySelector(`[data-a=again]`).addEventListener(`click`,()=>this.on.again()),l.querySelector(`[data-a=title]`).addEventListener(`click`,()=>this.on.title()),l.querySelector(`[data-a=share]`).addEventListener(`click`,()=>Mu(e))}settings(e,t=!1){let n=e.settings,r=Nu(`<div class="pause">
      <h2>${t?`settings`:`paused`}</h2>
      <label>music <input type="range" min="0" max="1" step="0.05" data-k="music" value="${n.music}"></label>
      <label>sound <input type="range" min="0" max="1" step="0.05" data-k="sfx" value="${n.sfx}"></label>
      <label>screen shake <input type="checkbox" data-k="shake" ${n.shake?`checked`:``}></label>
      <label>slower game (75%) <input type="checkbox" data-k="slow" ${n.speed<1?`checked`:``}></label>
      <label>look up key <button class="rebind" data-k="lookKey">${Fu(n.lookKey)}</button></label>
      <label>item key <button class="rebind" data-k="itemKey">${Fu(n.itemKey)}</button></label>
      <div class="btns">${t?``:`<button class="btn small" data-a="title">leave the park</button>`}<button class="btn small go" data-a="resume">${t?`done`:`carry on`}</button></div>
    </div>`);this.show(r,`pause`);let i=()=>this.on.settings(n);r.querySelectorAll(`input[type=range]`).forEach(e=>e.addEventListener(`input`,()=>{n[e.dataset.k]=Number(e.value),i()})),r.querySelector(`[data-k=shake]`).addEventListener(`change`,e=>{n.shake=e.target.checked,i()}),r.querySelector(`[data-k=slow]`).addEventListener(`change`,e=>{n.speed=e.target.checked?.75:1,i()}),r.querySelectorAll(`.rebind`).forEach(e=>e.addEventListener(`click`,()=>{let t=e;t.textContent=`press a key`;let r=e=>{e.preventDefault(),n[t.dataset.k]=e.code,t.textContent=Fu(e.code),removeEventListener(`keydown`,r,!0),i()};addEventListener(`keydown`,r,!0)})),r.querySelector(`[data-a=resume]`).addEventListener(`click`,()=>t?this.title(e):this.on.resume()),r.querySelector(`[data-a=title]`)?.addEventListener(`click`,()=>this.on.title())}banner(e,t){if(this.bannerCd>0)return;this.bannerCd=this.calm?2.4:1.3;let n=wu[e],r=n.lines[t%n.lines.length],i=Nu(`<div class="banner"><span class="ic">${Cu(`app_`+e,3)}</span><span class="tx"><span class="ap"><span>${n.app}</span><span>now</span></span><span class="ln">${r}</span></span></div>`);for(this.el.banners.prepend(i),this.bannerQ.push(i);this.bannerQ.length>(this.calm?1:2);)this.bannerQ.shift().remove();setTimeout(()=>{i.classList.add(`out`),setTimeout(()=>{i.remove(),this.bannerQ=this.bannerQ.filter(e=>e!==i)},320)},2300)}toast(e){let t=Nu(`<div class="toast">${e}</div>`);this.hud.appendChild(t),setTimeout(()=>t.remove(),1900)}float(e,t,n,r=``){let i=Nu(`<div class="float ${r}">${n}</div>`);i.style.left=e+`px`,i.style.top=t+`px`,this.hud.appendChild(i),setTimeout(()=>i.remove(),1100)}feedT=0;feedI=0;phoneFrame(e,t,n,r,i){let a=this.el.feedui||(this.el.feedui=this.hud.querySelector(`.feedui`));if(a.style.opacity=e.toFixed(3),e<=.01)return;a.style.transform=`translate(${(t-r).toFixed(1)}px, ${(n-i).toFixed(1)}px)`,a.style.width=(r*2).toFixed(1)+`px`,a.style.height=(i*2).toFixed(1)+`px`,a.style.fontSize=Math.max(9,Math.min(15,i*.055)).toFixed(1)+`px`;let o=performance.now();if(o-this.feedT>2600){this.feedT=o,this.feedI=(this.feedI+1)%ku.length;let[e,t]=ku[this.feedI];a.querySelector(`.fu`).textContent=e,a.querySelector(`.ft`).textContent=t,a.querySelector(`.fl`).textContent=(3+this.feedI*7919%97/3).toFixed(1)+`k`;let n=a.querySelector(`.fcap`);n.classList.remove(`in`),n.offsetWidth,n.classList.add(`in`);let r=a.querySelector(`.fprog i`);r.classList.remove(`run`),r.offsetWidth,r.classList.add(`run`)}}hitPhone(){this.el.phone.classList.remove(`hit`),this.el.phone.offsetWidth,this.el.phone.classList.add(`hit`)}hideHint(){this.hintDone=!0}coachSeen=new Set;coachT=0;coach(e,t,n){if(this.coachSeen.has(e))return;this.coachSeen.add(e);let r=matchMedia(`(pointer: coarse)`).matches,i=this.el.coach||(this.el.coach=this.hud.appendChild(Nu(`<div class="coach"></div>`)));i.innerHTML=r?n:t,i.classList.remove(`out`),i.offsetWidth,i.classList.add(`in`),clearTimeout(this.coachT),this.coachT=window.setTimeout(()=>i.classList.add(`out`),4200)}resetCoach(e){this.coachSeen=new Set(e?[`look`,`face`,`fomo`,`patch`,`grow`,`kneel`,`calm`]:[])}setKeys(e){this.last.itemKey=e.itemKey,this.el.kk.textContent=Fu(e.itemKey)}stick(e,t=0,n=0,r=0,i=0){let a=this.el.stickvis;a.classList.toggle(`on`,e),e&&(a.style.transform=`translate(${t}px, ${n}px)`,a.firstElementChild.style.transform=`translate(${r*27}px, ${i*27}px)`)}frame(e,t,n,r){this.bannerCd=Math.max(0,this.bannerCd-t);let i=e.run,a=e.st,o=e.me,s=(e,t,n)=>{this.last[e]!==t&&(this.last[e]=t,n())};s(`where`,a.i,()=>{this.el.where.innerHTML=`<b>${a.def.title}</b>, ${a.def.clock}`,this.el.clk.textContent=a.def.clock.replace(/ (am|pm)/,``);let e=this.hud.querySelector(`.fclk`);e&&(e.textContent=a.def.clock.replace(/ (am|pm)/,``))}),s(`tufts`,a.def.need*100+a.touched+a.i*1e4,()=>{this.el.tufts.innerHTML=Array.from({length:a.def.need},(e,t)=>`<span class="t ${t<a.touched?`on`:``}">${Cu(`grass`,2)}</span>`).join(``)}),s(`min`,Math.floor(i.minutes),()=>{this.el.minutes.firstElementChild.textContent=String(Math.floor(i.minutes))}),s(`unread`,a.critters.length+i.hits*7,()=>{this.el.un.textContent=String(a.critters.length*3+i.hits*7+12)}),s(`cracks`,i.cracks*10+i.stats.cracks,()=>{let e=this.el.phone.querySelectorAll(`svg.cracks path`),t=Math.round(i.cracks/i.stats.cracks*4);e.forEach((e,n)=>e.classList.toggle(`on`,n<t)),this.el.phone.classList.toggle(`dead`,i.phase===`lost`)});let c=this.el.fomo,l=o.look>.2||o.forced>0||o.fomo>.05;c.classList.toggle(`on`,l&&i.phase===`play`),l&&(c.style.transform=`translate(${n[0]-27}px, ${n[1]-26}px)`,c.querySelector(`.fg`).setAttribute(`stroke-dasharray`,`${(o.fomo*100).toFixed(1)} 100`),c.classList.toggle(`hot`,o.fomo>.75||o.forced>0));let u=this.el.item;if(s(`active`,i.active||``,()=>{if(u.hidden=!i.active,this.el.tuse.hidden=!i.active,i.active){let e=i.active;this.el.ii.innerHTML=Cu(e,3),this.el.tuse.innerHTML=Cu(e,3)}}),i.active){let e={airplane:16,dnd:9,blanket:18}[i.active];this.el.cd.style.setProperty(`--p`,`${i.activeCd/e*100}%`),u.classList.toggle(`ready`,i.activeCd<=0)}for(;this.arrows.length<r.length;){let e=Nu(`<div class="arrow"></div>`);this.hud.appendChild(e),this.arrows.push(e)}this.arrows.forEach((e,t)=>{let n=r[t];e.style.display=n?`block`:`none`,n&&(e.style.transform=`translate(${n[0]-8}px, ${n[1]-7}px) rotate(${n[2]+Math.PI/2}rad)`)})}},Lu={bark:.457,clear:1.6,dash:.653,feedhit:1.6,fomo:.153,grace:.468,hit:1.6,item_airplane:1.413,item_blanket:1.6,item_dnd:1.259,lookup:.468,lose:.251,mute:.525,mute_small:.525,patch:1.122,ping_dm:.575,ping_group:1.035,ping_invite:1.274,ping_news:.733,ping_ping:1.462,ping_streak:.575,sprout:.376,step_grass:.403,step_stone:.617,tele:.479,ui_card:.479,ui_click:.767,wave:.501,win:1.135},Ru=`ping_ping.ping_dm.ping_group.ping_news.ping_streak.ping_invite.mute.mute_small.hit.step_stone.step_grass.patch.sprout.lookup.fomo.clear.lose.win.bark.dash.tele.item_airplane.item_dnd.item_blanket.feedhit.wave.ui_click.ui_card.grace.amb_city.amb_park.amb_pond.amb_meadow.amb_night.music_run.music_boss.music_title`.split(`.`),zu=class{ctx=null;bufs=new Map;base;master;sfx;musicBus;world;phoneLP;phoneHP;ambGain;musicGain;music=null;amb=null;vol={music:.7,sfx:.85};lastStep=0;loading=null;ready=!1;want={music:null,amb:null};constructor(e){this.base=e}unlock(){let e=navigator.userActivation;if(e&&!e.hasBeenActive)return;if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let n=new t;this.ctx=n,this.master=n.createGain(),this.master.connect(n.destination),this.sfx=n.createGain(),this.sfx.gain.value=this.vol.sfx,this.sfx.connect(this.master),this.musicGain=n.createGain(),this.musicGain.gain.value=this.vol.music,this.phoneHP=n.createBiquadFilter(),this.phoneHP.type=`highpass`,this.phoneHP.frequency.value=380,this.phoneLP=n.createBiquadFilter(),this.phoneLP.type=`lowpass`,this.phoneLP.frequency.value=2600,this.phoneLP.Q.value=1.2,this.musicBus=n.createGain(),this.musicBus.connect(this.phoneHP),this.phoneHP.connect(this.phoneLP),this.phoneLP.connect(this.musicGain),this.musicGain.connect(this.master),this.world=n.createBiquadFilter(),this.world.type=`lowpass`,this.world.frequency.value=1400,this.ambGain=n.createGain(),this.ambGain.gain.value=.3,this.ambGain.connect(this.world),this.world.connect(this.master),this.loading=this.loadAll().then(()=>{this.ready=!0,this.want.music&&this.loop(`music`,this.want.music),this.want.amb&&this.loop(`amb`,this.want.amb,2)})}async loadAll(){let e=this.ctx;await Promise.all(Ru.map(async t=>{try{let n=await fetch(`${this.base}audio/${t}.mp3`);if(!n.ok){this.bufs.set(t,null);return}this.bufs.set(t,await e.decodeAudioData(await n.arrayBuffer()))}catch{this.bufs.set(t,null)}}))}setVolumes(e,t){this.vol={music:e,sfx:t},this.ctx&&(this.sfx.gain.setTargetAtTime(t,this.ctx.currentTime,.05),this.musicGain.gain.setTargetAtTime(e,this.ctx.currentTime,.05))}play(e,t={}){let n=this.ctx,r=this.bufs.get(e);if(!n||!r)return;let i=n.createBufferSource();i.buffer=r,i.playbackRate.value=t.rate??1;let a=n.createGain();a.gain.value=(t.gain??1)*(Lu[e]??1);let o=a;if(t.pan){let e=n.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,t.pan)),a.connect(e),o=e}i.connect(a),o.connect(t.world?this.world:this.sfx),i.start()}loop(e,t,n=1.2){this.want[e]=t;let r=this.ctx;if(!r||!this.ready)return;let i=e===`music`?this.music:this.amb;if(i?.name===t)return;let a=this.bufs.get(t);if(i){let e=i.src;e._g.gain.setTargetAtTime(0,r.currentTime,n/3),setTimeout(()=>{try{e.stop()}catch{}},n*1500)}if(!a){e===`music`?this.music=null:this.amb=null;return}let o=r.createBufferSource();o.buffer=a,o.loop=!0;let s=r.createGain();s.gain.value=0,s.gain.setTargetAtTime(1,r.currentTime,n/3),o._g=s,o.connect(s),s.connect(e===`music`?this.musicBus:this.ambGain),o.start(),e===`music`?this.music={src:o,name:t}:this.amb={src:o,name:t}}musicFor(e){this.loop(`music`,e)}ambience(e){this.loop(`amb`,e,2)}mix(e,t){let n=this.ctx;if(!n)return;let r=n.currentTime,i=t?e:1;this.phoneLP.frequency.setTargetAtTime(2600+i*17e3,r,.08),this.phoneHP.frequency.setTargetAtTime(380*(1-i)+20,r,.08),this.world.frequency.setTargetAtTime(1400+i*18e3,r,.08),this.ambGain.gain.setTargetAtTime(.28+i*.55,r,.15)}onEvent(e,t){if(!this.ctx)return;let n=e=>(e-t.me.x)/140;switch(e.e){case`ping`:this.play(`ping_`+e.kind,{pan:n(e.x)*.6});break;case`mute`:this.play(e.small?`mute_small`:`mute`,{gain:e.small?.7:1,rate:e.small?1.15+Math.random()*.15:.85+Math.random()*.1,pan:n(e.x)});break;case`hit`:this.play(`hit`);break;case`step`:{let t=this.ctx.currentTime;if(t-this.lastStep<.12)break;this.lastStep=t,this.play(e.grass?`step_grass`:`step_stone`,{rate:.9+Math.random()*.2,world:!0});break}case`patch`:this.play(`patch`,{pan:n(e.x)});break;case`sprout`:this.play(`sprout`,{rate:.9+Math.random()*.25,world:!0});break;case`lookup`:this.play(`lookup`);break;case`swipe`:e.small||this.play(`dash`,{rate:1.35,pan:n(e.x)});break;case`swipemiss`:this.play(`ui_click`,{gain:.5});break;case`kneel`:this.play(`step_grass`,{rate:.8,world:!0}),this.play(`grace`,{gain:.7});break;case`fomo`:this.play(`fomo`);break;case`grace`:this.play(`grace`);break;case`clear`:this.play(`clear`);break;case`lose`:this.play(`lose`);break;case`win`:this.play(`win`);break;case`bark`:this.play(`bark`,{rate:.95+Math.random()*.1,pan:n(e.x)});break;case`dash`:this.play(`dash`,{pan:n(e.x)});break;case`tele`:this.play(`tele`,{pan:n(e.x)});break;case`item`:this.play(`item_`+e.id);break;case`feedhit`:this.play(`feedhit`);break;case`wave`:this.play(`wave`);break;case`pick`:this.play(`ui_card`)}}};async function Bu(e){let t=new Image;t.src=e,await t.decode();let n=document.createElement(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`);return r.drawImage(t,0,0),r.getImageData(0,0,t.width,t.height)}async function Vu(e,t){let n=[];try{let e=await fetch(`${t}art/strips.json`);e.ok&&(n=await e.json())}catch{return[]}let r=[];return await Promise.all(n.map(async n=>{try{let i=await(await fetch(`${t}art/${n}.json`)).json(),a=await Bu(`${t}art/${n}.png`),o=i.slice_w,s=i.slice_h,c=i.count,l=s,u=o,d=new Uint8ClampedArray(l*c*u*4);for(let e=0;e<c;e++)for(let t=0;t<s;t++)for(let n=0;n<o;n++){let r=(t*a.width+e*o+n)*4,i=t,s=((o-1-n)*l*c+e*l+i)*4;d[s]=a.data[r],d[s+1]=a.data[r+1],d[s+2]=a.data[r+2],d[s+3]=a.data[r+3]>127?255:0}e.addPixels(n,l,u,c,d),r.push(n)}catch{}})),r}var Hu=Math.PI*2,Uu=(e,t=0,n=1)=>e<t?t:e>n?n:e,Wu=(e,t,n)=>e+(t-e)*n,Gu=(e,t,n)=>Uu((e-t)/(n-t)),Ku=(e,t,n)=>{let r=Gu(n,e,t);return r*r*(3-2*r)},qu={linear:e=>e,inQuad:e=>e*e,outQuad:e=>1-(1-e)*(1-e),inOutQuad:e=>e<.5?2*e*e:1-(-2*e+2)**2/2,inCubic:e=>e*e*e,outCubic:e=>1-(1-e)**3,inOutCubic:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,inQuart:e=>e*e*e*e,outQuart:e=>1-(1-e)**4,inExpo:e=>e<=0?0:2**(10*e-10),outExpo:e=>e>=1?1:1-2**(-10*e),inSine:e=>1-Math.cos(e*Math.PI/2),outSine:e=>Math.sin(e*Math.PI/2),inOutSine:e=>-(Math.cos(Math.PI*e)-1)/2,inBack:(e,t=1.70158)=>e<=0?0:e>=1?1:(t+1)*e*e*e-t*e*e,outBack:(e,t=1.70158)=>e<=0?0:e>=1?1:1+(t+1)*(e-1)**3+t*(e-1)**2,outElastic:e=>e<=0?0:e>=1?1:2**(-10*e)*Math.sin((e*10-.75)*(2*Math.PI/3))+1,outBounce:e=>{let t=7.5625,n=2.75;return e<1/n?t*e*e:e<2/n?t*(e-=1.5/n)*e+.75:e<2.5/n?t*(e-=2.25/n)*e+.9375:t*(e-=2.625/n)*e+.984375}},Ju=class{constructor(e=1){this.s=e>>>0||1}next(){let e=this.s=this.s+1831565813>>>0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}sign(){return this.next()<.5?-1:1}pick(e){return e[Math.floor(this.next()*e.length)]}gauss(){return(this.next()+this.next()+this.next()+this.next()-2)*1.732}},Yu=(e,t,n)=>255<<24|(n&255)<<16|(t&255)<<8|e&255,Xu=e=>e&255,Zu=e=>e>>>8&255,Qu=e=>e>>>16&255;function K(e){if(typeof e==`number`)return e;let t=e.replace(`#`,``);t.length===3&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]);let n=parseInt(t.slice(0,6),16);return Yu(n>>16&255,n>>8&255,n&255)}var $u=e=>`#`+[Xu(e),Zu(e),Qu(e)].map(e=>e.toString(16).padStart(2,`0`)).join(``);function ed(e,t,n){return n=Uu(n),Yu(Xu(e)+(Xu(t)-Xu(e))*n,Zu(e)+(Zu(t)-Zu(e))*n,Qu(e)+(Qu(t)-Qu(e))*n)}var td=(e,t)=>Yu(Math.min(255,Xu(e)*t),Math.min(255,Zu(e)*t),Math.min(255,Qu(e)*t)),nd=e=>e.map(K);function rd(e,t){return e=e.map(K),e.length===t?e:Array.from({length:t},(n,r)=>e[Math.round(r*(e.length-1)/Math.max(1,t-1))])}var id={fire:[`#1f0b10`,`#4a1118`,`#8c1d1c`,`#cc3a1a`,`#f2701f`,`#ffae35`,`#ffe27a`,`#fff8d6`],ember:[`#1a0a0e`,`#3d1012`,`#701a14`,`#a8301a`,`#e0561e`,`#ff8a2a`,`#ffc46a`],lava:[`#14060a`,`#380a10`,`#6e1210`,`#ac2410`,`#e8501a`,`#ff8c2a`,`#ffd25a`],smoke:[`#0e0c12`,`#1d1a22`,`#2e2a35`,`#433e4b`,`#5c5664`,`#7b7484`,`#a39cab`],dust:[`#1c1610`,`#33281c`,`#4f3f2c`,`#6e5a40`,`#927a58`,`#b89f78`,`#dcc8a2`],ice:[`#0c1430`,`#162c5c`,`#1f4f94`,`#2f7fcc`,`#58b4ec`,`#9bdcff`,`#d8f4ff`,`#ffffff`],water:[`#081830`,`#0e2e5a`,`#14508c`,`#1c76bc`,`#36a2e0`,`#78ccf4`,`#c4ecff`,`#ffffff`],electric:[`#0a0f2e`,`#172a78`,`#2550d0`,`#3f8cff`,`#7cc8ff`,`#c8f0ff`,`#ffffff`],volt:[`#24160a`,`#5e3a0c`,`#a8680f`,`#e8a218`,`#ffd23c`,`#fff08a`,`#ffffff`],poison:[`#0d1a0c`,`#173a14`,`#265e18`,`#3f8a1e`,`#6cb82a`,`#a8e04a`,`#e0ff8a`],holy:[`#2a1c08`,`#5a3e10`,`#9a6c18`,`#d8a428`,`#ffd84a`,`#fff09a`,`#fffbe6`,`#ffffff`],heal:[`#08201a`,`#0f3f2c`,`#17663e`,`#24924e`,`#3ec466`,`#7ee88a`,`#c8ffc4`,`#ffffff`],arcane:[`#140a26`,`#2b1252`,`#481c88`,`#6b2cc0`,`#9a48ec`,`#c684ff`,`#ecc8ff`,`#ffffff`],shadow:[`#050308`,`#0f0a18`,`#1c1230`,`#2c1a4a`,`#432468`,`#5e3290`,`#8048b8`,`#a970e0`],blood:[`#14040a`,`#3a0a14`,`#6a101c`,`#a01824`,`#d42a30`,`#ff5a50`,`#ff9a8a`],earth:[`#140e0a`,`#2a1e14`,`#47321e`,`#69492a`,`#8e6638`,`#b88a52`,`#dcb47c`],stone:[`#0e0e12`,`#1c1c24`,`#2c2c38`,`#42424f`,`#5c5c6b`,`#7d7d8c`,`#a4a4b2`,`#d0d0da`],gold:[`#1e1206`,`#4a2c08`,`#86520c`,`#c48412`,`#f0b424`,`#ffe066`,`#fff6c4`,`#ffffff`],leaf:[`#0c1a0e`,`#163418`,`#225224`,`#357530`,`#4f9a3a`,`#7cc048`,`#b4e070`,`#e4ffb0`],wood:[`#160c06`,`#2e1a0c`,`#4a2c14`,`#6a421e`,`#8e5c2c`,`#b47c40`,`#d8a464`],metal:[`#0c0e14`,`#1c2230`,`#2e3648`,`#4a5468`,`#6e7a90`,`#9aa6ba`,`#d0d8e6`,`#ffffff`],bone:[`#1a1814`,`#3a352c`,`#5e5648`,`#8a806c`,`#b8ad96`,`#e4dcc8`,`#fffaf0`],neon:[`#1a0516`,`#3d0a33`,`#701560`,`#b0228f`,`#f53cd1`,`#ff86e6`,`#ffd2f6`,`#ffffff`],cyber:[`#041418`,`#08303a`,`#0c5260`,`#108088`,`#18b4b0`,`#4ce8d8`,`#b4fff0`,`#ffffff`],matrix:[`#020a04`,`#05200c`,`#0a3c16`,`#106624`,`#1a9a34`,`#3cd650`,`#a4ffa8`,`#e8ffe8`],candy:[`#ff4a5a`,`#ff9a2a`,`#ffe03c`,`#5ad84a`,`#3cc8ff`,`#7a6cff`,`#f53cd1`],night:[`#07060d`,`#0c0a18`,`#131026`,`#1b1734`,`#241f44`,`#2f2956`]};Object.fromEntries(Object.entries(id).map(([e,t])=>[e,nd(t)]));var q=K(`#ffffff`);K(`#000000`),K(`#0b0a10`),K(`#f53cd1`);var ad=[[1,0],[-1,0],[0,1],[0,-1]],od=[[1,1],[1,-1],[-1,1],[-1,-1]],sd=[`#fff3a6`,`#ffe26b`,`#ff8a2a`,`#f2561d`].map(K),cd=[`#ffffff`,`#fff3a6`,`#ffe26b`,`#ffc23d`,`#ff8a2a`,`#f2561d`,`#c9281f`,`#8a1f17`,`#4a1712`].map(K),ld=[`#7b6f72`,`#5d5660`,`#433d48`,`#2b2630`,`#1a171e`].map(K),ud=(e,t)=>e[Math.min(e.length-1,Math.max(0,Math.floor(t*e.length)))],J={SPARK:0,MOTE:1,STREAK:2,FLAKE:3,VAPOUR:4,DUST:5,STAR:6,EMBER:7,SMOKE:8,FIRE:9,BRAND:10,GRIT:11},dd={SMOKES:1,BIG:2,BACK:4},fd=new Set([J.VAPOUR,J.DUST,J.SMOKE]),pd=class{constructor(e={}){this.R=e.rng??new Ju(e.seed??1),this.list=[],this.t=0,this.ground=e.ground??(()=>1/0),this.sparks=(e.sparks??sd).map(K),this.haze=e.haze===void 0?null:K(e.haze),this.onLand=e.onLand??null}spawn(e,t,n,r,i,a,o=q,s=1,c=0,l=0){this.list.push({k:e,x:t,y:n,vx:r,vy:i,life:a,max:a,col:o?K(o):0,size:s,seed:this.R.next()*100,delay:c,flag:l})}get count(){return this.list.length}update(e){this.t+=e;let t=this.R,n=this.t;for(let r=this.list.length-1;r>=0;r--){let i=this.list[r];if(i.delay>0)i.delay-=e;else if((i.life-=e)<=0){if(i.k===J.FIRE&&i.flag&dd.SMOKES){let e=i.flag&dd.BIG;this.spawn(J.SMOKE,i.x,i.y,i.vx*.6,i.vy*.6-6,e?t.range(1.3,2.3):t.range(.8,1.4),0,i.size*(e?.85:.7),0,e?dd.BIG:0)}this.list.splice(r,1)}else{switch(i.k){case J.FIRE:i.vy-=95*e,i.vx+=Math.sin(n*17+i.seed)*30*e,i.vx-=i.vx*5*e,i.vy-=i.vy*3.2*e;break;case J.GRIT:{i.vy+=950*e,i.vx-=i.vx*.8*e;let n=this.ground(i.x),r=i.y+i.vy*e;i.x+=i.vx*e,i.vy>0&&i.y<=n&&r>=n?(i.y=n-.25,i.vy>130&&t.chance(.4)?(i.vy=-i.vy*.25,i.vx=i.vx*.5+t.range(-10,10)):(i.vx=i.vy=0,i.life=Math.min(i.life,.5))):i.y=r;continue}case J.BRAND:{i.vy+=760*e,i.vx-=i.vx*.9*e,t.chance(.9*Math.min(1,e*60))&&this.spawn(J.FIRE,i.x,i.y,i.vx*.1+t.range(-7,7),i.vy*.1-10,t.range(.16,.32),0,t.range(.9,1.7)*(.5+i.life/i.max*.6),0,t.chance(.4)?dd.SMOKES:0);let n=this.ground(i.x),a=i.y+i.vy*e;i.x+=i.vx*e,i.vy>0&&i.y<=n&&a>=n?(this.onLand?.(i.x,n),this.list.splice(r,1)):i.y=a;continue}case J.SPARK:{i.vy+=427.5*e,i.vx-=i.vx*2.2*e,i.vy-=i.vy*2.2*e;let t=this.ground(i.x),n=i.y+i.vy*e;i.x+=i.vx*e,i.vy>0&&i.y<=t&&n>=t?(i.vy=-i.vy*.45,i.vx*=.7,i.y=t-.25):i.y=n;continue}case J.STREAK:i.vx+=i.vx*3*e,i.vy+=i.vy*3*e;break;case J.FLAKE:i.vx-=i.vx*2.2*e,i.vy-=i.vy*2.2*e-35*e,i.x+=Math.sin(this.t*2.5+i.seed)*7*e;break;case J.EMBER:i.vy+=(-30+Math.sin(n*3+i.seed)*20)*e,i.vx+=Math.cos(n*2.3+i.seed)*45*e,i.vx-=i.vx*1.6*e,i.vy-=i.vy*1.6*e;break;case J.SMOKE:{let t=i.flag&dd.BIG;i.vy-=(t?23:16)*e,i.vx+=Math.sin(n*1.3+i.seed)*8*e,i.vx-=i.vx*1.6*e,i.vy-=i.vy*1.2*e;break}case J.MOTE:i.vx-=i.vx*.6*e,i.vy-=i.vy*.6*e;break;default:{let t=fd.has(i.k)?4:1.6;i.vx-=i.vx*t*e,i.vy-=i.vy*t*e+5*e}}i.x+=i.vx*e,i.y+=i.vy*e}}}draw(e,t){for(let n of this.list){if(n.delay>0||t&&(fd.has(n.k)||n.flag&dd.BACK?`back`:`front`)!==t)continue;let r=n.life/n.max,i=n.x,a=n.y,o=Math.hypot(n.vx,n.vy)||1,s=n.vx/o,c=n.vy/o;switch(n.k){case J.SPARK:{let t=this.sparks,n=r>.6?t[0]:r>.3?t[1]:t[2],l=Math.min(9,1+o*.022);e.line(i-s*l,a-c*l,i-s*l*.4,a-c*l*.4,r>.5?n:t[t.length-1]),e.line(i-s*l*.45,a-c*l*.45,i,a,n),e.glow(i,a,3,n,.45*r);break}case J.MOTE:{let t=Math.min(16,.5+o*.026)*n.size,l=r<.35?r/.35:1;e.line(i-s*t,a-c*t,i-s*t*.35,a-c*t*.35,td(n.col,.55),l),e.line(i-s*t*.4,a-c*t*.4,i,a,n.col,l),e.glow(i,a,2.5+n.size,n.col,.4*r);break}case J.STREAK:{let t=Uu(o/30,1,7);for(let r=t;r>=0;r-=.5)e.dot(i-s*r,a-c*r,r<1?q:r<t*.5?n.col:td(n.col,.6),r<t*.5?1:1.2-r/t);e.glow(i,a,4,n.col,.4);break}case J.FLAKE:{let t=Math.min(1,r*3);if(e.dot(i,a,n.col,t),n.size>1.3)for(let[r,o]of ad)e.dot(i+r,a+o,td(n.col,.8),t*.8);break}case J.VAPOUR:{let t=n.size*(.6+(1-r)*.9);e.disc(i,a,t,n.col,r**1.3*.45),this.haze&&e.glow(i,a,t*1.8,this.haze,.16*r);break}case J.DUST:e.disc(i,a,n.size*(.6+(1-r)*.9),n.col,r**1.3*.7);break;case J.SMOKE:{let t=1-r,o=n.flag&dd.BIG,s=n.size*(.65+Math.min(1,t*2.5)*.45+t*(o?.5:.4)),c=Math.min(1,t*12)*Math.min(1,r*2.4)*(o?.7:.58),l=n.col?ed(n.col,ud(ld,t),t):ud(ld,t*1.05);e.disc(i,a,s,l,c*.45),e.disc(i+s*.05,a+s*.06,s*.74,l,c*.62),t<.5&&e.disc(i-s*.22,a-s*.3,s*.5,ed(l,q,.12),c*.4*(1-t*2));break}case J.FIRE:{let t=1-r,o=Math.min(.999,t**.62+n.seed%1*.1),s=cd,c=s.length,l=Math.min(c-2,Math.floor(o*(c-1))),u=n.size*(.55+.45*Math.min(1,t*7))*(1-t*.55),d=s[l];l>=c-2?e.disc(i,a,u,d,Math.min(1,r*3)*.85):(e.circle(i,a,u,s[Math.min(c-1,l+2)]),e.circle(i-u*.16,a-u*.22,u*.78,d),u>1.6&&e.circle(i,a-u*.9,u*.42,d),l<=3&&u>1.8&&e.circle(i-u*.28,a-u*.34,u*.36,s[Math.max(0,l-1)]),l<6&&e.glow(i,a,u*2.4+2,d,.18*r));break}case J.BRAND:e.circle(i,a,1.6,sd[3]),e.px(i,a,Math.sin(this.t*40+n.seed)>0?sd[0]:sd[1]),e.px(i+1,a,sd[1]),e.glow(i,a,7,sd[2],.45);break;case J.GRIT:(r>.25||r*4>.5)&&(e.px(i,a,n.col),n.size>=2&&(e.px(i+1,a,n.col),e.px(i,a+1,td(n.col,.8)),e.px(i+1,a+1,td(n.col,.7))));break;case J.EMBER:{let t=r>.6?this.sparks[0]:r>.3?this.sparks[1]:this.sparks[2];if(r<.25&&Math.sin(this.t*40+n.seed)<0)break;e.px(i,a,t),n.size>1.5&&e.px(i,a+1,this.sparks[this.sparks.length-1]),e.glow(i,a,3+n.size,t,.35*r);break}default:{let t=.6+.4*Math.sin(this.t*(8+n.seed%5)+n.seed);if(n.size<1){t*r>.25&&e.px(i,a,t>.8?q:n.col),e.glow(i,a,3,n.col,.4*r*t);break}_d(e,i,a,n.size*t*Math.min(1,r*3),n.col,td(n.col,.75),.5*r*t)}}}}},md={SHARD:0,CHUNK:1,DRIP:2},hd=class{constructor(e={}){this.list=[],this.ground=e.ground??(()=>1/0)}add(e){let t=e.life??1;this.list.push({kind:md.SHARD,vx:0,vy:0,a:0,va:0,s:1,c:q,g:1,drag:0,bounce:0,rest:!1,...e,life:t,max:t})}get count(){return this.list.length}update(e){for(let t=this.list.length-1;t>=0;t--){let n=this.list[t];if((n.life-=e)<=0){this.list.splice(t,1);continue}if(n.rest)continue;n.vy+=950*n.g*e,n.vx-=n.vx*n.drag*e,n.vy-=n.vy*n.drag*e,n.x+=n.vx*e,n.y+=n.vy*e,n.a+=n.va*e;let r=this.ground(n.x),i=n.vy;n.g<=0||n.y<r||i<=0||(n.y=r-.01,n.kind===md.DRIP?n.life=0:n.bounce>0&&i>70?(n.vy=-i*n.bounce,n.vx*=.7,n.va*=.6):(n.rest=!0,n.vx=n.vy=0))}}draw(e){for(let t of this.list){let n=Math.min(1,t.life/.4),r=Math.cos(t.a),i=Math.sin(t.a);if(t.kind===md.SHARD)for(let a=-t.s/2;a<=t.s/2;a+=.5)e.dot(t.x+r*a,t.y+i*a,a>t.s/2-.6?q:K(t.c),n);else if(t.kind===md.DRIP)e.dot(t.x,t.y,K(t.c),n),e.dot(t.x,t.y-1,K(t.c),n*.5);else{let a=(t.ramp??[`#1c2030`,`#3a4a66`,`#6e86a8`,`#a8c0dc`,`#e8f2ff`]).map(K),o=a.length,s=Math.round(t.x),c=Math.round(t.y),l=Math.ceil(t.s)+1;for(let u=-l;u<=l;u++)for(let d=-l;d<=l;d++){let l=(d+.5)*r+(u+.5)*i,f=-(d+.5)*i+(u+.5)*r,p=Math.abs(l)/t.s+Math.abs(f)/(t.s*.62);p>1.3||e.dot(s+d,c+u,p>1?a[0]:f<0?l<0?a[o-1]:a[o-2]:l<0?a[o-3]:a[Math.max(1,o-4)],n)}}}}},gd=class{constructor(){this.list=[]}add(e,t,n,r,i,a){this.list.push({x:e,y:t,r:n,color:K(r),k:i,life:a,max:a})}update(e){for(let t=this.list.length-1;t>=0;t--)(this.list[t].life-=e)<=0&&this.list.splice(t,1)}draw(e){for(let t of this.list){let n=t.life/t.max;e.glow(t.x,t.y,t.r*(.55+.45*n),t.color,t.k*n*n)}}};function _d(e,t,n,r,i,a=i,o=.6){let s=Math.round(r);if(s<1)return;let c=Math.floor(t),l=Math.floor(n);for(let t=1;t<=s;t++){let n=t>s*.6?a:i;for(let[r,i]of ad)e.px(c+r*t,l+i*t,n)}if(s>=3)for(let[t,n]of od)e.px(c+t,l+n,i);if(s>=6)for(let[t,n]of od)e.px(c+t*2,l+n*2,a);e.px(c,l,q),e.glow(t,n,4+s*2,i,o)}function vd(e,t,n,r,i,a){if(r<1)return;let o=a.map(K),s=o.length;for(let a=0;a<8;a++){let c=a*Math.PI/4,l=a%4==0?r:a%2==0?r*.6:r*.3,u=Math.cos(c),d=Math.sin(c);for(let r=0;r<=l;r+=.5){let a=r/l;e.dot(t+u*r,n+d*r,a<.35?q:a<.7?o[s-2]:o[s-3],a<.6?1:i*1.5*(1-a)+.2)}}}function yd(e,t,n,r,i,a,o,s,c=()=>!0,l=!1){if(r<=0||o<=0)return;let u=s.map(K),d=u.length;for(let s=0,f=Math.ceil(r*Hu*1.2);s<f;s++){let p=s/f*Hu,m=Math.cos(p),h=Math.sin(p);if(c(p))for(let s=a;s>=0;s-=.5){let c=s/a,f=c<.15?l?q:u[d-1]:c<.4?u[d-2]:c<.7?u[d-3]:u[d-4];e.dot(t+m*(r-s),n+h*(r-s)*i,f,o*(c<.4?1.2:1.15-c))}}}var bd={A:`.#.|#.#|###|#.#|#.#`,B:`##.|#.#|##.|#.#|##.`,C:`.##|#..|#..|#..|.##`,D:`##.|#.#|#.#|#.#|##.`,E:`###|#..|##.|#..|###`,F:`###|#..|##.|#..|#..`,G:`.##|#..|#.#|#.#|.##`,H:`#.#|#.#|###|#.#|#.#`,I:`###|.#.|.#.|.#.|###`,J:`..#|..#|..#|#.#|.#.`,K:`#.#|#.#|##.|#.#|#.#`,L:`#..|#..|#..|#..|###`,M:`#.#|###|###|#.#|#.#`,N:`##.|#.#|#.#|#.#|#.#`,O:`.#.|#.#|#.#|#.#|.#.`,P:`##.|#.#|##.|#..|#..`,Q:`.#.|#.#|#.#|##.|.##`,R:`##.|#.#|##.|#.#|#.#`,S:`.##|#..|.#.|..#|##.`,T:`###|.#.|.#.|.#.|.#.`,U:`#.#|#.#|#.#|#.#|###`,V:`#.#|#.#|#.#|#.#|.#.`,W:`#.#|#.#|###|###|#.#`,X:`#.#|#.#|.#.|#.#|#.#`,Y:`#.#|#.#|.#.|.#.|.#.`,Z:`###|..#|.#.|#..|###`,0:`###|#.#|#.#|#.#|###`,1:`.#.|##.|.#.|.#.|###`,2:`##.|..#|.#.|#..|###`,3:`##.|..#|.#.|..#|##.`,4:`#.#|#.#|###|..#|..#`,5:`###|#..|##.|..#|##.`,6:`.##|#..|###|#.#|###`,7:`###|..#|.#.|.#.|.#.`,8:`###|#.#|###|#.#|###`,9:`###|#.#|###|..#|##.`,"+":`...|.#.|###|.#.|...`,"-":`...|...|###|...|...`,"!":`#|#|#|.|#`,"?":`##.|..#|.#.|...|.#.`,".":`.|.|.|.|#`,",":`..|..|..|.#|#.`,":":`.|#|.|#|.`,"/":`..#|..#|.#.|#..|#..`,"%":`#.#|..#|.#.|#..|#.#`,x:`...|#.#|.#.|#.#|...`,"*":`#.#|.#.|#.#|...|...`,"'":`#|#|.|.|.`,"(":`.#|#.|#.|#.|.#`,")":`#.|.#|.#|.#|#.`,"<":`..#|.#.|#..|.#.|..#`,">":`#..|.#.|..#|.#.|#..`,"=":`...|###|...|###|...`,_:`...|...|...|...|###`,"#":`#.#|###|#.#|###|#.#`},xd={A:`.###.|#...#|#...#|#####|#...#|#...#|#...#`,B:`####.|#...#|#...#|####.|#...#|#...#|####.`,C:`.###.|#...#|#....|#....|#....|#...#|.###.`,D:`####.|#...#|#...#|#...#|#...#|#...#|####.`,E:`#####|#....|#....|####.|#....|#....|#####`,F:`#####|#....|#....|####.|#....|#....|#....`,G:`.###.|#...#|#....|#.###|#...#|#...#|.####`,H:`#...#|#...#|#...#|#####|#...#|#...#|#...#`,I:`###|.#.|.#.|.#.|.#.|.#.|###`,J:`..###|...#.|...#.|...#.|...#.|#..#.|.##..`,K:`#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#`,L:`#....|#....|#....|#....|#....|#....|#####`,M:`#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#`,N:`#...#|#...#|##..#|#.#.#|#..##|#...#|#...#`,O:`.###.|#...#|#...#|#...#|#...#|#...#|.###.`,P:`####.|#...#|#...#|####.|#....|#....|#....`,Q:`.###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#`,R:`####.|#...#|#...#|####.|#.#..|#..#.|#...#`,S:`.####|#....|#....|.###.|....#|....#|####.`,T:`#####|..#..|..#..|..#..|..#..|..#..|..#..`,U:`#...#|#...#|#...#|#...#|#...#|#...#|.###.`,V:`#...#|#...#|#...#|#...#|#...#|.#.#.|..#..`,W:`#...#|#...#|#...#|#.#.#|#.#.#|#.#.#|.#.#.`,X:`#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#`,Y:`#...#|#...#|.#.#.|..#..|..#..|..#..|..#..`,Z:`#####|....#|...#.|..#..|.#...|#....|#####`,0:`.###.|#...#|#..##|#.#.#|##..#|#...#|.###.`,1:`.#.|##.|.#.|.#.|.#.|.#.|###`,2:`.###.|#...#|....#|...#.|..#..|.#...|#####`,3:`#####|...#.|..#..|...#.|....#|#...#|.###.`,4:`...#.|..##.|.#.#.|#..#.|#####|...#.|...#.`,5:`#####|#....|####.|....#|....#|#...#|.###.`,6:`..##.|.#...|#....|####.|#...#|#...#|.###.`,7:`#####|....#|...#.|..#..|.#...|.#...|.#...`,8:`.###.|#...#|#...#|.###.|#...#|#...#|.###.`,9:`.###.|#...#|#...#|.####|....#|...#.|.##..`,"!":`#|#|#|#|#|.|#`,"?":`.###.|#...#|....#|...#.|..#..|.....|..#..`,"+":`.....|..#..|..#..|#####|..#..|..#..|.....`,"-":`....|....|....|####|....|....|....`,".":`.|.|.|.|.|.|#`,",":`..|..|..|..|..|.#|#.`,":":`.|.|#|.|.|#|.`,"/":`....#|....#|...#.|..#..|.#...|#....|#....`,"%":`##...|##..#|...#.|..#..|.#...|#..##|...##`,x:`.....|.....|#...#|.#.#.|..#..|.#.#.|#...#`,"*":`.....|..#..|#.#.#|.###.|#.#.#|..#..|.....`,"'":`#|#|.|.|.|.|.`,"<":`...#|..#.|.#..|#...|.#..|..#.|...#`,">":`#...|.#..|..#.|...#|..#.|.#..|#...`,"=":`....|....|####|....|####|....|....`,"(":`..#|.#.|#..|#..|#..|.#.|..#`,")":`#..|.#.|..#|..#|..#|.#.|#..`,"#":`.#.#.|.#.#.|#####|.#.#.|#####|.#.#.|.#.#.`};function Sd(e,t){let n={};for(let[r,i]of Object.entries(e)){let e=i.split(`|`);if(n[r]={w:e[0].length,rows:e.map(e=>[...e].map(e=>e===`#`))},e.length!==t)throw Error(`glyph ${r} has ${e.length} rows, expected ${t}`)}return n}var Cd={mini:{h:5,space:2,gap:1,glyphs:Sd(bd,5)},big:{h:7,space:3,gap:1,glyphs:Sd(xd,7)}};function wd(e,t=`mini`){let n=Cd[t],r=0;for(let t of String(e)){let e=n.glyphs[t]??n.glyphs[t.toUpperCase()];r+=(e?e.w:n.space)+n.gap}return Math.max(0,r-n.gap)}function Td(e,t,n){let r=Cd[t],i=0;for(let t of String(e)){let e=r.glyphs[t]??r.glyphs[t.toUpperCase()];if(!e)i+=r.space+r.gap;else{for(let t=0;t<r.h;t++)for(let r=0;r<e.w;r++)e.rows[t][r]&&n(i+r,t);i+=e.w+r.gap}}}var Ed=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(e=>(e+.5)/16),Dd={c:0,a:1,l:0,k:0},Od=new WeakMap,kd=(e,...t)=>typeof e==`function`?e(...t):e,Ad=class{constructor(e){this.frame=e,this.reset()}reset(){let e=this.frame;return this.w=e.w,this.h=e.h,this.ox=e.ox|0,this.oy=e.oy|0,this.C=e.color,this.L=e.light,this.tx=0,this.ty=0,this.fx=1,this.cs=1,this.sn=0,this.fade=1,this.lightK=1,this.layer=`front`,this}place(e,t,n=!1,r=0){return this.tx=e,this.ty=t,this.fx=n?-1:1,this.cs=Math.cos(r),this.sn=Math.sin(r),this}toX(e,t){return this.tx+e*this.fx*this.cs-t*this.sn}toY(e,t){return this.ty+e*this.fx*this.sn+t*this.cs}fromX(e,t){let n=e-this.tx,r=t-this.ty;return(n*this.cs+r*this.sn)*this.fx}fromY(e,t){let n=e-this.tx,r=t-this.ty;return-n*this.sn+r*this.cs}cellX(e,t){return Math.floor(this.toX(Math.floor(e)+.5,Math.floor(t)+.5))}cellY(e,t){return Math.floor(this.toY(Math.floor(e)+.5,Math.floor(t)+.5))}put(e,t,n,r=1){if(!n||(r*=this.fade,r<1&&r<=Ed[(t&3)<<2|e&3]))return;let i=e-this.ox,a=t-this.oy;i<0||a<0||i>=this.w||a>=this.h||(this.C[a*this.w+i]=n)}add(e,t,n,r=1){if(r*=this.fade*this.lightK,r<=.004)return;let i=e-this.ox,a=t-this.oy;if(i<0||a<0||i>=this.w||a>=this.h)return;let o=a*this.w+i,s=this.L[o],c=Math.min(255,(s&255)+(n&255)*r)|0,l=Math.min(255,(s>>>8&255)+(n>>>8&255)*r)|0,u=Math.min(255,(s>>>16&255)+(n>>>16&255)*r)|0;this.L[o]=255<<24|u<<16|l<<8|c}blendPx(e,t,n,r){if(r*=this.fade,!n||r<=.004)return;let i=e-this.ox,a=t-this.oy;if(i<0||a<0||i>=this.w||a>=this.h)return;let o=a*this.w+i,s=this.C[o],c=(s>>>24)/255,l=r+c*(1-r),u=r/l,d=e=>(n>>>e&255)*u+(s>>>e&255)*(1-u)&255;this.C[o]=(l*255&255)<<24|d(16)<<16|d(8)<<8|d(0)}blend(e,t,n,r){this.blendPx(this.cellX(e,t),this.cellY(e,t),n,r)}disc(e,t,n,r,i){if(n<.5)return this.blend(e,t,kd(r,0,0),kd(i,0,0));this.each(e-n,t-n,e+n,t+n,(a,o,s,c)=>{let l=a-e,u=o-t,d=l*l+u*u;if(d>n*n)return;let f=Math.sqrt(d)/n,p=Math.atan2(u,l);this.blendPx(s,c,kd(r,f,p),kd(i,f,p))})}get(e,t){let n=this.cellX(e,t)-this.ox,r=this.cellY(e,t)-this.oy;return n<0||r<0||n>=this.w||r>=this.h?0:this.C[r*this.w+n]}px(e,t,n){this.put(this.cellX(e,t),this.cellY(e,t),n,1)}dot(e,t,n,r=1){r>0&&this.put(this.cellX(e,t),this.cellY(e,t),n,r)}light(e,t,n,r=1){this.add(this.cellX(e,t),this.cellY(e,t),n,r)}each(e,t,n,r,i){let a=1/0,o=-1/0,s=1/0,c=-1/0;for(let i=0;i<4;i++){let l=i&1?n:e,u=i&2?r:t,d=this.toX(l,u),f=this.toY(l,u);d<a&&(a=d),d>o&&(o=d),f<s&&(s=f),f>c&&(c=f)}let l=Math.max(Math.floor(a),this.ox),u=Math.min(Math.ceil(o),this.ox+this.w-1),d=Math.max(Math.floor(s),this.oy),f=Math.min(Math.ceil(c),this.oy+this.h-1);for(let e=d;e<=f;e++)for(let t=l;t<=u;t++){let n=t+.5,r=e+.5;i(this.fromX(n,r),this.fromY(n,r),t,e)}}shade(e,t,n,r,i){let a=Dd;this.each(e,t,n,r,(e,t,n,r)=>{a.c=0,a.a=1,a.l=0,a.k=0;let o=i(e,t,a)||a.c;o&&this.put(n,r,o,a.a),a.k>0&&this.add(n,r,a.l||o,a.k)})}line(e,t,n,r,i,a=1){let o=this.cellX(e,t),s=this.cellY(e,t),c=this.cellX(n,r),l=this.cellY(n,r),u=Math.abs(c-o),d=-Math.abs(l-s),f=o<c?1:-1,p=s<l?1:-1,m=Math.max(u,-d)||1,h=typeof i==`function`,g=typeof a==`function`,_=u+d,v=0;for(;;){let e=v++/m;if(this.put(o,s,h?i(e):i,g?a(e):a),o===c&&s===l)break;let t=2*_;t>=d&&(_+=d,o+=f),t<=u&&(_+=u,s+=p)}}polyline(e,t,n=1){for(let r=1;r<e.length;r++)this.line(e[r-1][0],e[r-1][1],e[r][0],e[r][1],t,n)}beam(e,t,n,r,i,a,o=1){let s=i/2,c=n-e,l=r-t,u=c*c+l*l||1e-9;this.shade(Math.min(e,n)-s,Math.min(t,r)-s,Math.max(e,n)+s,Math.max(t,r)+s,(n,r,i)=>{let d=Uu(((n-e)*c+(r-t)*l)/u),f=e+c*d-n,p=t+l*d-r,m=f*f+p*p;if(m>s*s)return;let h=Math.sqrt(m)/s;i.c=kd(a,d,h),i.a=kd(o,d,h)})}circle(e,t,n,r,i=1){if(n<.6)return this.dot(e,t,kd(r,0,0),kd(i,0,0));this.shade(e-n,t-n,e+n,t+n,(a,o,s)=>{let c=a-e,l=o-t,u=c*c+l*l;if(u>n*n)return;let d=Math.sqrt(u)/n,f=Math.atan2(l,c);s.c=kd(r,d,f),s.a=kd(i,d,f)})}ellipse(e,t,n,r,i,a=1){n<=0||r<=0||this.shade(e-n,t-r,e+n,t+r,(o,s,c)=>{let l=(o-e)/n,u=(s-t)/r,d=l*l+u*u;if(d>1)return;let f=Math.sqrt(d),p=Math.atan2(u,l);c.c=kd(i,f,p),c.a=kd(a,f,p)})}ring(e,t,n,r,i,a=1){let o=Math.max(0,n-r);this.shade(e-n,t-n,e+n,t+n,(s,c,l)=>{let u=s-e,d=c-t,f=u*u+d*d;if(f>n*n||f<o*o)return;let p=r>0?(Math.sqrt(f)-o)/(n-o||1):1,m=Math.atan2(d,u);l.c=kd(i,p,m),l.a=kd(a,p,m)})}arc(e,t,n,r,i,a,o,s=1){let c=a-i,l=typeof r==`function`;this.shade(e-n,t-n,e+n,t+n,(a,u,d)=>{let f=a-e,p=u-t,m=Math.sqrt(f*f+p*p);if(m>n)return;let h=Math.atan2(p,f)-i;if(h-=Math.floor(h/(Math.PI*2))*Math.PI*2,h>c)return;let g=h/c,_=l?r(g):r;if(_<=0||m<n-_)return;let v=(m-(n-_))/_;d.c=kd(o,g,v),d.a=kd(s,g,v)})}rect(e,t,n,r,i,a=1){if(this.sn===0){let o=Math.round(e),s=Math.round(t),c=Math.round(e+n),l=Math.round(t+r);for(let e=s;e<l;e++)for(let t=o;t<c;t++)this.put(this.cellX(t,e),this.cellY(t,e),i,a)}else this.shade(e,t,e+n,t+r,(o,s,c)=>{o<e||s<t||o>=e+n||s>=t+r||(c.c=i,c.a=a)})}poly(e,t,n=1){let r=1/0,i=1/0,a=-1/0,o=-1/0;for(let[t,n]of e)t<r&&(r=t),t>a&&(a=t),n<i&&(i=n),n>o&&(o=n);let s=e.length;this.shade(r,i,a,o,(r,i,a)=>{let o=!1;for(let t=0,n=s-1;t<s;n=t++){let[a,s]=e[t],[c,l]=e[n];s>i!=l>i&&r<(c-a)*(i-s)/(l-s)+a&&(o=!o)}o&&(a.c=kd(t,r,i),a.a=kd(n,r,i))})}tri(e,t,n,r,i,a,o,s=1){this.poly([[e,t],[n,r],[i,a]],o,s)}glow(e,t,n,r,i=.5){if(n<1||i<=.004)return;let a=this.toX(e,t),o=this.toY(e,t),s=Math.floor(a-n),c=Math.ceil(a+n),l=Math.floor(o-n),u=Math.ceil(o+n);for(let e=l;e<=u;e++){let t=(e+.5-o)/n;for(let o=s;o<=c;o++){let s=(o+.5-a)/n,c=s*s+t*t;if(c>=1)continue;let l=1-Math.sqrt(c);this.add(o,e,r,l*l*i)}}}glowLine(e,t,n,r,i,a,o=.5){if(i<1||o<=.004)return;let s=this.toX(e,t),c=this.toY(e,t),l=this.toX(n,r),u=this.toY(n,r),d=l-s,f=u-c,p=d*d+f*f||1e-9,m=Math.floor(Math.min(s,l)-i),h=Math.ceil(Math.max(s,l)+i),g=Math.floor(Math.min(c,u)-i),_=Math.ceil(Math.max(c,u)+i);for(let e=g;e<=_;e++)for(let t=m;t<=h;t++){let n=t+.5,r=e+.5,l=Uu(((n-s)*d+(r-c)*f)/p),u=s+d*l-n,m=c+f*l-r,h=Math.sqrt(u*u+m*m)/i;if(h>=1)continue;let g=1-h;this.add(t,e,a,g*g*o)}}glowRing(e,t,n,r,i,a=.5){if(r<1||a<=.004)return;let o=this.toX(e,t),s=this.toY(e,t),c=n+r;for(let e=Math.floor(s-c);e<=Math.ceil(s+c);e++)for(let t=Math.floor(o-c);t<=Math.ceil(o+c);t++){let c=Math.abs(Math.hypot(t+.5-o,e+.5-s)-n)/r;if(c>=1)continue;let l=1-c;this.add(t,e,i,l*l*a)}}sprite(e,t,n,r,i={}){let a=Od.get(e);a||Od.set(e,a=e.map(e=>[...e]));let o=i.scale??1,s=i.a??1,c=a[0]?.length??0,l={};for(let e=0;e<a.length;e++)for(let u=0;u<a[e].length;u++){let d=a[e][u];if(d===`.`||d===` `)continue;let f=i.tint;if(f===void 0&&(f=l[d],f===void 0&&(f=l[d]=t[d]===void 0?0:K(t[d]))),!f)continue;let p=i.flip?c-1-u:u,m=i.flipY?a.length-1-e:e;o===1?this.dot(n+p,r+m,f,s):this.rect(n+p*o,r+m*o,o,o,f,s)}}text(e,t,n,r,i={}){let a=i.font??`mini`,o=i.scale??1,s=i.a??1,c=wd(e,a)*o,l=Math.round(i.align===`center`?t-c/2:i.align===`right`?t-c:t),u=Math.round(n),d=i.outline,f=i.shadow;d!==void 0&&Td(e,a,(e,t)=>this.rect(l+e*o-1,u+t*o-1,o+2,o+2,d,s)),f!==void 0&&Td(e,a,(e,t)=>this.rect(l+e*o+1,u+t*o+1,o,o,f,s)),Td(e,a,(e,t)=>this.rect(l+e*o,u+t*o,o,o,kd(r,e,t),s))}measure(e,t={}){let n=t.scale??1;return[wd(e,t.font??`mini`)*n,Cd[t.font??`mini`].h*n]}mask(e,t,n,r,i=1){for(let a=0;a<e.h;a++)for(let o=0;o<e.w;o++)e.data[a*e.w+o]&&this.dot(t+o,n+a,kd(r,o,a),kd(i,o,a))}outline(e,t,n,r,i=1){let a=(t,n)=>t>=0&&n>=0&&t<e.w&&n<e.h&&e.data[n*e.w+t];for(let o=-1;o<=e.h;o++)for(let s=-1;s<=e.w;s++)!a(s,o)&&(a(s-1,o)||a(s+1,o)||a(s,o-1)||a(s,o+1))&&this.dot(t+s,n+o,kd(r,s,o),kd(i,s,o))}},jd=[`....kkkkk...`,`..kkhhhhhk..`,`.khhhhhhhhk.`,`.khhhhhhhhhk`,`.khhssssshhk`,`.khsessesshk`,`.khsessesshk`,`..ksssssssk.`,`...kkSSSkk..`,`..kttttttk..`,`.kttTttTttk.`,`.ksttTTttsk.`,`.kstttttttk.`,`..kbbbbbbk..`,`..kppkkppk..`,`..kppk.kppk.`,`..kppk.kppk.`,`..koook.kook`,`..kkkkk.kkkk`],Md={k:`#17121f`,h:`#7a4128`,s:`#f3c49d`,S:`#c98b6c`,e:`#17121f`,t:`#5f6f94`,T:`#46536f`,b:`#8a5a32`,p:`#38334a`,o:`#6a4030`,H:`#a35d34`,w:`#ffffff`,m:`#a3564a`,g:`#e8c060`,L:`#7f90b6`,O:`#8f5a3f`,P:`#4b4560`,c:`#f53cd1`,C:`#ff8fe6`,D:`#a31f8a`},Nd={k:`#0e0c14`,A:`#e4e6ec`,B:`#b6b9c3`,C:`#868995`,D:`#5c5e6a`,E:`#6e707c`,F:`#4b4d58`,G:`#34353f`,J:`#2a2b33`,m:`#f53cd1`},Pd=`...........kkk..........,..........kAABk.........,.........kAAABJk........,.........kABBJJk........,.........kBBBJCDk.......,.........kBCJDDDk.......,.........kkJJJDk........,.......kkkkABBJCkk......,......kAABCJBCCCkDk.....,......kABBCJCCCmDkDk....,......kBBCDDJCDDDkDk....,......kABCDJDDDDDkk.....,.....kAABDkDDDDJkk......,.....kABCDkDDJJGkk......,.....kABCkJJJGGGkk......,....kJJCDkFFFGGGk.......,....kAJJDkJJJGGGk.......,....kJCJJkABBJGGk.......,.....kJCCkBBCDJJJk......,.....kCCCJBBCDJJDk......,.....kCCCDJCCDkJDDk.....,......kCDDJBCDkDDDk.....,.......kDJJJCDkDDDkk....,.......kJBCJCDkDDDkk....,.......kBDJBCDkCDDkk....,........kJJBCDkCDDk.....,........kBBBCDkCCDDk....,........kBBBCDkCCDDk....,.........kBBCDkJDDDk....,........kBJJJJkCJJJk....,........kBBCCDkCCDDk....,........kBBCDDkCDDk.....,........kBBCDkCCDDk.....,........kBCCDkCCDDk.....,........kBCDDkCDDDk.....,.......kJBCJkkkDJkkkk...,.......kAJJAAAAkCCCCCk..,........kkkkkkkkkkkkk...`.split(`,`);function Fd(e,t=1){let n=e.length*t,r=e[0].length*t,i=new Uint8Array(r*n);return e.forEach((e,n)=>[...e].forEach((e,a)=>{if(e!==`.`)for(let e=0;e<t*t;e++)i[(n*t+(e/t|0))*r+a*t+e%t]=1})),{w:r,h:n,data:i}}var Id={1:Fd(jd,1),2:Fd(Pd,1)};function Ld(e,t){let n=e[0].length,r=new Uint32Array(n*e.length);return e.forEach((e,i)=>[...e].forEach((e,a)=>r[i*n+a]=e===`.`?0:K(t[e]))),r}var Rd={1:Ld(jd,Md),2:Ld(Pd,Nd)};function zd(e=1){e=e===2?2:1;let t=Id[e],n=-Math.floor(t.w/2),r=-t.h;return{mask:t,pixels:Rd[e],x:n,y:r,w:t.w,h:t.h,k:e,head:[0,r],chest:[0,e===2?-26:r+11],...e===2?{eyes:[[13,3],[15,3]]}:{}}}function Bd(e,t,n=0,r=0){return{w:e,h:t,ox:n,oy:r,color:new Uint32Array(e*t),light:new Uint32Array(e*t)}}function Vd(e){return e.color.fill(0),e.light.fill(0),e}var Hd=new WeakMap;function Ud(e){let t=Hd.get(e);return t||Hd.set(e,t=new Ad(e)),t.reset()}var Wd=.3,Gd=e=>Array.isArray(e)&&e.length>0&&e.every(e=>typeof e==`number`||/^#[0-9a-f]{3,8}$/i.test(e));function Kd(e,t={}){let n={...e.options??{},...t};for(let[r,i]of Object.entries(e.options??{}))Gd(i)&&Gd(t[r])&&t[r].length!==i.length&&(n[r]=rd(t[r],i.length).map($u));return e.actor&&!n.actor&&(n.actor=zd(e.actor===2?2:1)),n}function qd(e,t={}){let n=e.meta??{},r=Kd(n,t),i=e.create?e.create(r):e,a=n.duration??1,o=0,s=1/0;return{meta:n,options:r,get t(){return o},update(e){if(o+=e,!i.update)return;let t=Math.max(1,Math.ceil(e*120-1e-9));for(let n=0;n<t;n++)i.update(e/t,r)},draw(e,t){let c=Ud(e);c.place(r.x??0,r.y??0,!!r.flip,r.angle??0),c.fade=s===1/0?1:Uu(1-(o-s)/Wd),c.lightK=r.light??1;let l=n.loop?o%a:Math.min(o,a);t!==`front`&&i.drawBack&&(c.layer=`back`,i.drawBack(c,l,r)),t!==`back`&&(c.layer=`front`,i.draw(c,l,r))},stop(){s===1/0&&(s=o)},done(){return o-s>=Wd||!n.loop&&o>=a}}}K(`#15131d`),K(`#0d0b14`),K(`#221d33`),K(`#4a4263`),K(`#2b2639`),K(`#211d2d`),K(`#1a1724`);var Jd=Object.fromEntries(Object.entries(Nd).map(([e,t])=>[e,K(t)>>>0]));Jd.k,Jd.J,Jd.m,Jd.A,Jd.B,Jd.C,Jd.D,Jd.E,Jd.F,Jd.G,Jd.G;var Yd=Math.PI/180,Xd=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Zd=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Qd=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],$d=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ef=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],tf=e=>Math.hypot(e[0],e[1],e[2]),nf=e=>Qd(e,1/(tf(e)||1e-6)),rf=e=>{let t=Math.cos(e),n=Math.sin(e);return[t,0,n,0,1,0,-n,0,t]},af=e=>{let t=Math.cos(e),n=Math.sin(e);return[t,-n,0,n,t,0,0,0,1]},of=(e,t)=>{let n=Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[r*3+i]=e[r*3]*t[i]+e[r*3+1]*t[3+i]+e[r*3+2]*t[6+i];return n},sf=(e,t)=>[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]],cf=e=>Math.max(0,Math.min(1,e)),lf={pelvis:19.7,spine1:2.8,spine2:4.6,shoulderUp:2.5,shoulderOut:5.9,neckUp:4,headUp:3.1,hipDown:1.1,hipOut:2.8,thigh:8.6,shin:8.3,upper:7.6,fore:7.4,turn:36*Yd},uf={lean:0,crouch:0,yaw:0,fx:-3,fy:-15,bx:5,by:-15,ffx:-2,ffy:-4,fbx:3,fby:-4};function df(e,t,n,r,i){let a=Zd(t,e),o=tf(a),s=n+r-.02;o>s&&(a=Qd(a,s/o),o=s);let c=nf(a),l=(n*n-r*r+o*o)/(2*o),u=Math.sqrt(Math.max(0,n*n-l*l)),d=Zd(i,Qd(c,$d(i,c)));return d=tf(d)<1e-4?nf(ef(c,[0,0,1])):nf(d),{joint:Xd(e,Xd(Qd(c,l),Qd(d,u))),end:Xd(e,a),u:c,v:d}}function ff(e,t){return{t:e,R:t}}function pf(e,t,n){let r=nf(Zd(t,e)),i=Zd(n,Qd(r,$d(n,r)));i=tf(i)<1e-4?nf(ef(r,[0,0,1])):nf(i);let a=ef(r,i);return ff(e,[r[0],i[0],a[0],r[1],i[1],a[1],r[2],i[2],a[2]])}var mf=e=>Pf[e];function hf(e){let t={...uf,...e},n=t.lean,r=t.weapon&&mf(t.weapon),i=t.offWeapon&&mf(t.offWeapon),a=t.sa??0,o=t.wl??1,s=Math.sqrt(Math.max(0,1-o*o))*(t.wz??1),c=[Math.cos(a)*o,-Math.sin(a)*o,s],l=[-Math.sin(a),-Math.cos(a),0],u=!!(t.two&&r),d=t.fz??(u?3:4.5),f=(t.fx-uf.fx)/24,p=u?0:(t.bx-uf.bx)/22,m=lf.turn+(f>=0?-44*Yd*Math.min(1,f):28*Yd*Math.min(1,-f*1.8));m+=(p>0?34*Yd*Math.min(1,p):0)+(t.twist??0)*4*Yd,t.turn!==void 0&&(m=t.turn);let h=lf.turn+(m-lf.turn)*.45,g=Math.atan2(n,13),_=of(af(-g*.25),rf(-h)),v=of(af(-g),rf(-m)),y=[t.ffx,-t.ffy-1.8,t.fzz??2.4],b=[t.fbx,-t.fby-1.8,t.bzz??-2.4],x=[n*.2,lf.pelvis-t.crouch,0],S=e=>Xd(x,sf(_,[0,-lf.hipDown,e*lf.hipOut])),C=(lf.thigh+lf.shin)*.995;for(let[e,t]of[[1,y],[-1,b]]){let n=S(e),r=n[0]-t[0],i=n[2]-t[2],a=r*r+i*i;if(a<C*C){let e=t[1]+Math.sqrt(C*C-a);n[1]>e&&(x=[x[0],x[1]-(n[1]-e),x[2]])}}let w=Xd(x,[Math.sin(g*.45)*lf.spine1,Math.cos(g*.45)*lf.spine1,0]),T=Xd(w,[Math.sin(g)*lf.spine2,Math.cos(g)*lf.spine2,0]),E=Xd(T,sf(v,[0,lf.neckUp,0])),ee=lf.turn*.9+(m-lf.turn)*.35,te=g*.35+(t.hy??0)*7*Yd,D=(t.hx??0)*7*Yd,ne=of(af(-te-D),rf(-ee)),re=Xd(E,sf(ne,[.15,lf.headUp,0])),ie=(e,t)=>{let n=Xd(T,sf(v,[0,lf.shoulderUp,e*lf.shoulderOut])),r=Zd(t,n),i=tf(r);return Xd(n,Qd(nf(r),Math.min(1.8,Math.max(0,i-11)*.35)))},O=[t.fx,-t.fy,d],ae=u?[t.fx+c[0]*r.two,-t.fy+c[1]*r.two,d+c[2]*r.two]:[t.bx,-t.by,t.bz??(t.armsFront?5.5:-4.5)],oe=ie(1,O),k=ie(-1,ae),se=(e,t,n,r)=>{let i=cf((t[1]-n[1]+2)/10),a=[-.55+i*1.1,-1+i*.9,e*(.45+i*.5)];if(!r)return a;let o=nf(Zd(t,n)),s=a,c=1/0;for(let e=0;e<16;e++){let i=e/16*Math.PI*2,l=nf(ef(o,[.3,1,.2])),u=ef(o,l),d=Xd(Qd(l,Math.cos(i)),Qd(u,Math.sin(i))),f=df(n,t,lf.upper,lf.fore,d),p=nf(Zd(f.end,f.joint)),m=Math.abs($d(p,r))*.7+(1-$d(nf(a),d))*.55;m<c&&(c=m,s=d)}return s},ce=r?r.across?l:c:null,le=u?r.across?l:c:i?[Math.cos(t.sb??Math.PI),-Math.sin(t.sb??Math.PI),0]:null,ue=df(oe,O,lf.upper,lf.fore,se(1,O,oe,ce)),de=df(k,ae,lf.upper,lf.fore,se(-1,ae,k,le)),fe=e=>sf(_,[1,0,e*.35]),pe=S(1),me=S(-1),he=df(pe,y,lf.thigh,lf.shin,fe(1)),ge=df(me,b,lf.thigh,lf.shin,fe(-1)),_e=e=>{let t=h*.6+e*8*Yd;return[Math.cos(t),0,Math.sin(t)]},ve={pelvis:ff(x,_),waist:ff(w,of(af(-g*.6),rf(-(m+h)/2))),chest:ff(T,v),head:ff(re,ne),neck:ff(E,ne),upperN:pf(oe,ue.joint,ue.v),foreN:pf(ue.joint,ue.end,ue.v),upperF:pf(k,de.joint,de.v),foreF:pf(de.joint,de.end,de.v),thighN:pf(pe,he.joint,he.v),shinN:pf(he.joint,he.end,he.v),thighF:pf(me,ge.joint,ge.v),shinF:pf(ge.joint,ge.end,ge.v)};return ve.footN=ff(he.end,of(rf(-Math.atan2(_e(1)[2],_e(1)[0])),af(t.toeF?-55*Yd:0))),ve.footF=ff(ge.end,of(rf(-Math.atan2(_e(-1)[2],_e(-1)[0])),af(t.toeB?-55*Yd:0))),{B:ve,W:r,OW:i,q:t,axis:c,side:l,armN:ue,armF:de,legN:he,legF:ge,sN:oe,sF:k,hipN:pe,hipF:me,turn:m}}var gf=300,_f=240,vf=150,yf=180,bf=new Float32Array(gf*_f),xf=new Float32Array(gf*_f),Sf=new Int8Array(gf*_f),Cf=new Int8Array(gf*_f),wf=new Int8Array(gf*_f),Tf=new Float32Array(gf*_f),Ef=new Float32Array(gf*_f),Df=new Uint32Array(gf*_f),Of=[];nf([-.55,.72,.5]);var kf=0;function Af(e,t,n,r,i,a,o,s){if(Sf[e]===0)Of.push(e);else if(t<=bf[e])return;bf[e]=t,xf[e]=n,Sf[e]=r,Cf[e]=i,wf[e]=kf,Tf[e]=a,Ef[e]=o,Df[e]=s}var jf={pelvis:1,waist:2,chest:3,neck:4,head:5,face:6,upperN:7,elbowN:8,foreN:9,handN:10,upperF:11,elbowF:12,foreF:13,handF:14,thighN:15,kneeN:16,shinN:17,footN:18,thighF:19,kneeF:20,shinF:21,footF:22,weapon:23,offWeapon:24},Y=Object.fromEntries(Object.entries({hi:`#ffffff`,a:`#e8edf6`,b:`#a4afc6`,d:`#68748f`,gold:`#ffd84a`,goldD:`#b8862a`,grip:`#7a3a2a`,gripD:`#4a2018`,wood:`#8a5a32`,woodD:`#5a3820`,dark:`#3a3448`,darkD:`#262033`,olive:`#58663f`,oliveA:`#7d8c58`,oliveD:`#3a4529`}).map(([e,t])=>[e,K(t)>>>0]));function Mf(e,t,n,r){for(let i=t;i<=t+n+.01;i+=.4){let a=i-t,o=a>n-5?Math.max(0,(n-a)/5*r):r;for(let t=-o;t<=o+.01;t+=.4)e(i,t,t<-r*.4?Y.hi:t>r*.4?Y.d:Y.a)}}var Nf=(e,t,n,r,i,a=.8)=>{for(let o=t;o<=n;o+=.4)for(let t=-a;t<=a+.01;t+=.4)e(o,t,t>.1?i:r)},Pf={sword:{two:-4.4,draw(e,t){let n=t.two?-6.5:-2.6;Nf(e,n,2.2,Y.grip,Y.gripD);for(let t=-1.4;t<=1.4;t+=.4)e(n-.4,t,Y.gold);for(let t=-4.6;t<=4.6;t+=.4)e(2.6,t,Math.abs(t)>3.8?Y.goldD:Y.gold),e(3,t,Y.goldD);Mf(e,3.2,25,2.2)}},greatsword:{two:-4.8,draw(e){Nf(e,-7.2,2.2,Y.grip,Y.gripD);for(let t=-1.8;t<=1.8;t+=.4)e(-7.6,t,Y.gold);for(let t=-6.6;t<=6.6;t+=.4)e(2.6,t,Math.abs(t)>5.6?Y.goldD:Y.gold),e(3,t,Y.goldD);Mf(e,3.2,31,3);for(let t=4;t<=28;t+=.4)e(t,0,Y.b)}},dagger:{draw(e){Nf(e,-2.4,1.8,Y.grip,Y.gripD);for(let t=-2.6;t<=2.6;t+=.4)e(2.2,t,Y.goldD);Mf(e,2.6,10,1.3)}},spear:{two:-12,draw(e){Nf(e,-18,36,Y.wood,Y.woodD,.5),Mf(e,36,11,2);for(let t=-2.4;t<=2.4;t+=.4)e(36,t,Y.goldD)}},hammer:{two:-7,draw(e){for(let t of[-.8,0,.8])for(let n=-10;n<=18;n+=.4)for(let r=-.8;r<=.81;r+=.4)e(n,r,r>.1?Y.woodD:Y.wood,t);for(let t=18;t<=28;t+=.4)for(let n=-9;n<=9;n+=.4){let r=Math.abs(n)>7.4?n<0?Y.a:Y.d:t<20?Y.hi:t>26.4?Y.d:Math.abs(n)<2?Y.gold:Y.b;if(e(t,n,r,4.5),e(t,n,r,-4.5),t<18.4||t>27.6||Math.abs(n)>8.6)for(let r=-4;r<=4;r+=.4)e(t,n,n<0?Y.a:t>27.6?Y.d:Y.b,r)}}},scythe:{two:-11,draw(e){Nf(e,-16,31,Y.dark,Y.darkD,.5);for(let t=0;t<=28;t+=.4){let n=t/28,r=3.2*(1-n)+.3,i=31.5-n*n*12;for(let n=-r;n<=r;n+=.4)e(i+n,t+.8,n>r*.3?Y.hi:n<-r*.4?Y.d:Y.b)}}},claw:{draw(e){for(let t of[-2.4,0,2.4])for(let n=2;n<=9.5;n+=.4){let r=(n-2)/7.5,i=t+r*r*1.8;e(n,i,r>.55?Y.hi:Y.a),r<.6&&e(n,i+.8,Y.d)}}},bow:{across:!0,draw(e,t,n){for(let t=-1;t<=1.001;t+=.025){let n=t*17,r=6*(1-t*t)-1;e(r,n,Math.abs(t)>.85?Y.goldD:Y.wood),e(r+.8,n,Y.woodD)}let r=e.at(-1,-17),i=e.at(-1,17),a=t.pull?n:e.at(-1,0),o=(e,t,n)=>{let r=Math.max(2,Math.ceil(tf(Zd(t,e))/.4)),i=Y.a;for(let a=0;a<=r;a++){let o=Xd(e,Qd(Zd(t,e),a/r)),s=Math.round(o[0]),c=Math.round(o[1]),l=(yf-c)*gf+(vf+s);kf=-1,Af(l,o[2]+.05,2,jf.weapon,2,s,c,n??i)}};if(o(r,a),o(i,a),t.nocked){o(a,e.at(13,0),Y.wood);for(let t=9;t<=13;t+=.4)for(let n=-(13-t)*.45;n<=(13-t)*.45;n+=.4)e(t,n,Y.hi)}}},pistol:{across:!0,draw(e){for(let t=-1;t<=9.5;t+=.4)for(let n=-4.2;n<=-2.4;n+=.4)e(t,n,n<-3.6?Y.a:n>-2.9?Y.d:Y.b);for(let t=-1.2;t<=1.2;t+=.4)for(let n=-2.4;n<=2.4;n+=.4)e(t,n,Y.gripD);e(9,-4.6,Y.hi)}},launcher:{two:-9,draw(e){for(let t=-14;t<=22;t+=.4)for(let n=-6;n<=-1;n+=.4)e(t,n,n<-4.8?Y.oliveA:n>-2.2?Y.oliveD:Math.abs(t-3)<1.4?Y.gold:Y.olive);for(let t=-6.8;t<=-.2;t+=.4)e(22.4,t,Y.b),e(-14.4,t,Y.d)}},handle:{draw(e){Nf(e,-2.6,6,Y.grip,Y.gripD);for(let t=-1.6;t<=1.6;t+=.4)e(-3,t,Y.gold),e(6.4,t,Y.gold)}}};hf({}).B;var Ff=38,If=52,X=Object.fromEntries(Object.entries({ink:`#0b0a1a`,wood:`#724c2e`,woodL:`#a0703a`,woodD:`#4e331f`,straw:`#d2aa55`,strawL:`#f0d98a`,burlapD:`#86643a`,burlap:`#b38b57`,burlapL:`#c9a26c`,red:`#9a2f3c`,redL:`#c4434f`,white:`#ffffff`}).map(([e,t])=>[e,K(t)]));[`#efe7dc`,`#c9bfb8`,`#8f8693`,`#5a5468`].map(K);var Lf=new Uint32Array(1976);(function(){let e=(e,t,n)=>{e>=0&&t>=0&&e<Ff&&t<If&&(Lf[t*Ff+e]=n)},t=(t,n,r,i,a)=>{for(let o=0;o<i;o++)for(let i=0;i<r;i++)e(t+i,n+o,a)};t(15,38,8,14,X.ink),t(16,34,6,18,X.wood),t(16,34,2,18,X.woodL),t(20,34,2,18,X.woodD),t(1,18,36,1,X.ink),t(1,23,36,1,X.ink),t(1,19,36,4,X.wood),t(1,19,36,1,X.woodL),t(1,22,36,1,X.woodD);for(let[n,r]of[[0,-1],[33,1]]){t(n,17,5,8,X.straw);for(let[t,r,i]of[[2,16,X.straw],[3,15,X.strawL],[1,17,X.strawL],[2,25,X.straw],[1,26,X.strawL],[3,25,X.burlapD],[2,19,X.strawL],[3,21,X.strawL],[1,22,X.burlapD],[2,23,X.strawL]])e(n+t,r,i);e(r<0?n-1:n+5,19,X.straw),e(r<0?n-1:n+5,22,X.strawL)}let n=(n,r,i,a)=>{t(n+1,r,i-2,1,X.ink),t(n+1,r+a-1,i-2,1,X.ink),t(n,r+1,1,a-2,X.ink),t(n+i-1,r+1,1,a-2,X.ink),t(n+1,r+1,i-2,a-2,X.burlap),t(n+i-4,r+1,3,a-2,X.burlapD),t(n+1,r+a-3,i-2,2,X.burlapD),t(n+1,r+1,1,a-4,X.burlapL),t(n+1,r+1,i-6,1,X.burlapL);for(let t=r+2;t<r+a-2;t+=3)for(let r=n+3+t%2;r<n+i-4;r+=4)e(r,t,X.burlapD)};n(9,17,20,24);for(let t=19;t<36;t++)for(let n=11;n<27;n++){let r=Math.hypot(n-18.5,t-27);(r>4&&r<5.4||r<1.9)&&e(n,t,n+t<45?X.redL:X.red)}for(let t=10;t<28;t++)e(t,36,t&1?X.woodL:X.straw),e(t,37,t&1?X.woodD:X.wood);for(let[t,n,r]of[[11,41,X.straw],[12,42,X.strawL],[14,41,X.strawL],[15,42,X.straw],[23,41,X.straw],[24,42,X.strawL],[26,41,X.straw],[13,43,X.straw],[25,43,X.straw]])e(t,n,r);n(10,1,18,16);for(let t of[14,23])for(let n=-2;n<=2;n++)e(t+n,7+n,X.ink),e(t-n,7+n,X.ink);for(let t=14;t<24;t++)e(t,12,t&1?X.ink:X.burlapD);for(let t of[15,18,21])e(t,11,X.ink),e(t,13,X.ink);for(let t=12;t<26;t++)e(t,16,t&1?X.woodL:X.straw),e(t,17,t&1?X.wood:X.woodD);for(let[t,n,r]of[[13,0,X.straw],[15,0,X.strawL],[18,0,X.straw],[21,0,X.strawL],[24,0,X.straw],[9,4,X.straw],[28,6,X.straw],[8,7,X.strawL],[29,3,X.strawL]])e(t,n,r)})(),X.white,K(`#1a0c0e`),K(`#a8e8ff`),K(`#3a1a70`),K(`#fff4c0`),K(`#ff2040`),K(`#8fd6ff`),K(`#58c43a`),X.strawL,X.straw,X.straw,X.burlapD,X.burlapD;var Rf=new Uint8Array(912),zf=new Uint32Array(912);Pd.forEach((e,t)=>[...e].forEach((e,n)=>{e!==`.`&&(Rf[t*24+n]=1,zf[t*24+n]=K(Nd[e]))}));var Bf=new Int16Array(912).fill(-1);for(let e=0;e<38;e++)for(let t=0;t<24;t++){let n=-1,r=1e9;for(let i=Math.max(0,e-7);i<Math.min(38,e+8);i++)for(let a=Math.max(0,t-7);a<Math.min(24,t+8);a++){let o=(a-t)*(a-t)+(i-e)*(i-e);Rf[i*24+a]&&o<r&&(r=o,n=i*24+a)}Bf[e*24+t]=n}K(`#100e17`),K(`#0b0814`);function Vf(e,t,n,r,i,a=.4,o=td(i,.8)){let s=Math.round(r),c=Math.floor(t),l=Math.floor(n);if(!(s<0)){for(let t=1;t<=s;t++){let n=t===s&&s>1?o:i;e.px(c+t,l,n),e.px(c-t,l,n),e.px(c,l+t,n),e.px(c,l-t,n)}e.px(c,l,s>0?q:i),e.glow(c+.5,l+.5,3+s*2.5,i,a)}}var Hf=t({create:()=>Gf,meta:()=>Uf}),Uf={name:`Collect burst`,desc:`The moment of pickup: a white flash and a cross of light, a thin ring snapping out ahead of a softer one, twinkles thrown wide on curving paths that brake, hang and wink out.`,tags:[`pickup`,`collect`,`burst`,`sparkle`,`reward`,`one-shot`],size:[112,108],origin:[56,94],duration:1.35,loop:!1,fps:30,bg:`ground`,options:{palette:[`#1a0516`,`#3d0a33`,`#701560`,`#b0228f`,`#f53cd1`,`#ff86e6`,`#ffd2f6`,`#ffffff`],seed:3}},Wf=-30;function Gf(e){let t=rd(e.palette,8),n=new Ju(e.seed),r=new gd;r.add(0,Wf,36,t[5],.85,.32),r.add(0,Wf,14,q,.75,.08);let i=Array.from({length:14},(e,r)=>({x:0,y:Wf,a:r/14*Hu+n.range(-.2,.2),sp:n.range(145,225)*(r%3==0?1.12:.85),turn:(r%2?1:-1)*n.range(2.5,5),life:n.range(.75,1.15),age:0,size:r%3==0?2.6:n.range(1.2,2),tr:[],c:r%4==0?q:r%2?t[6]:t[5],ph:n.range(0,Hu)})),a=Array.from({length:7},()=>({x:n.range(-8,8),y:Wf+n.range(-4,6),vy:-n.range(12,30),life:n.range(.5,.9),d:n.range(.05,.25),w:n.range(0,Hu)})),o=0;return{update(e){o+=e;for(let t of i)t.age>t.life||(t.age+=e,t.tr.unshift([t.x,t.y]),t.tr.length>4&&t.tr.pop(),t.a+=t.turn*e*Math.max(0,1-t.age*1.5),t.sp-=t.sp*4.3*e,t.x+=Math.cos(t.a)*t.sp*e,t.y+=Math.sin(t.a)*t.sp*e+6*t.age*e,t.y>-2&&(t.y=-2,t.a=-Math.abs(t.a),t.sp*=.5));r.update(e)},draw(e){if(o<.07&&e.circle(0,Wf,5.5*(1-o/.07)+1,q),o<.16){let n=1-o/.16,r=26*qu.outCubic(Math.min(1,o/.03+.4))*n;for(let[i,a,o]of[[1,0,1],[-1,0,1],[0,1,.6],[0,-1,.6]])e.line(0,Wf,i*r*o,Wf+a*r*o,e=>e<.3?q:e<.65?t[6]:t[5],e=>(e<.5?1:(1-e)*2)*(.5+n));e.glow(0,Wf,20*n+4,t[5],.6*n)}let n=o/.32;if(n<1){let r=3+23*qu.outExpo(n);e.ring(0,Wf,r,1,n<.3?q:t[6],1.3-n*1.2),e.glowRing(0,Wf,r,4,t[5],.4*(1-n))}let s=(o-.04)/.5;if(s>0&&s<1){let n=2+16*qu.outCubic(s);e.ring(0,Wf,n,Math.max(1,2.6*(1-s)),t[5],1-s)}for(let n of i){if(n.age>n.life)continue;let r=1-n.age/n.life,i=.65+.35*Math.sin(n.age*26+n.ph);n.tr.forEach(([n,i],a)=>a>0&&e.dot(n,i,a<2?t[5]:t[4],(1-a/4)*r*1.4)),r<.3&&Math.sin(n.age*40+n.ph)<0||Vf(e,n.x,n.y,Math.round(n.size*i*Math.min(1,r*2.5)),n.c,.45*r)}for(let n of a){let r=o-n.d;if(r<0||r>n.life)continue;let i=1-r/n.life,a=n.x+Math.sin(r*6+n.w)*1.5,s=n.y+n.vy*r;e.dot(a,s,i>.5?t[6]:t[5],i*1.5),e.glow(a+.5,s+.5,3,t[5],.3*i)}r.draw(e)}}}var Kf=400;new Float32Array(Kf),new Float32Array(Kf),new Float32Array(Kf);function qf(e,t,n,r,i,a,o,s,c=1){let l=Math.cos(a),u=Math.sin(a),d=Math.cos(o),f=Math.max(.55,Math.abs(d)*i),p=d<0,m=Math.ceil(r/2+2),h=Math.round(t),g=Math.round(n),_=(e,t)=>{let n=(e+.5)*l+(t+.5)*u+r/2,i=-(e+.5)*u+(t+.5)*l;if(n<0||n>r)return 0;let a=f*Math.sin(Math.PI*n/r)**.75;return Math.abs(i)<=a?i<0?1:2:0};for(let t=-m;t<=m;t++)for(let n=-m;n<=m;n++){let i=_(n,t);if(!i){(_(n-1,t)||_(n+1,t)||_(n,t-1)||_(n,t+1))&&e.dot(h+n,g+t,s[0],c);continue}let a=(n+.5)*l+(t+.5)*u+r/2,o=-(n+.5)*u+(t+.5)*l,d=Math.abs(o)<.5&&a>r*.12&&a<r*.88&&f>1.2;e.dot(h+n,g+t,d?s[1]:i===1===p?s[2]:s[3],c)}e.dot(h-l*(r/2+1),g-u*(r/2+1),s[1],c)}var Jf=t({create:()=>ip,meta:()=>Yf}),Yf={name:`Healing bloom`,desc:`A sprout pushes up and unfurls, a bud swells and opens round a glowing golden heart in a flare of healing light; its petals lift away one by one as motes.`,tags:[`nature`,`heal`,`flower`,`plant`,`buff`,`ground`,`one-shot`],size:[124,120],origin:[62,108],duration:3.3,loop:!1,fps:30,bg:`ground`,options:{palette:[`#0c1a10`,`#173a1a`,`#24582a`,`#357a34`,`#52a03e`,`#86c84e`,`#c4ec7a`,`#f4ffd0`],petal:[`#4a1a3a`,`#a8406e`,`#ec8ab0`,`#ffd8e8`],heart:[`#a8641a`,`#f0b42e`,`#ffe680`,`#fffbe0`],seed:4}},Xf=.42,Zf=.75,Qf=1.05,$f=1.7,ep=2.4,tp=36,np=6;function rp(e,t,n,r,i,a,o){let s=Math.round(t),c=Math.round(n),l=(e,t)=>e===0&&Math.abs(t)<=r||t===0&&Math.abs(e)<=r;for(let t=-r-1;t<=r+1;t++)for(let n=-r-1;n<=r+1;n++)l(n,t)?e.dot(s+n,c+t,o&&!n&&!t?q:t<0||n<0?i[6]:i[5],a):r>1&&(l(n-1,t)||l(n+1,t)||l(n,t-1)||l(n,t+1))&&e.dot(s+n,c+t,i[2],a*.8);e.glow(t,n,5+r*2,i[6],.35*a)}function ip(e){let t=rd(e.palette,8),n=rd(e.petal,4),r=rd(e.heart,4),i=new Ju(e.seed),a=new pd({rng:i,ground:()=>0,sparks:[r[3],r[2],r[1],r[0]]}),o=new gd,s=[],c=[],l=Array.from({length:np},(e,t)=>({az:t/np*Hu+.3,off:t*.7%1,gone:!1,at:$f+t*.37%1*.55})),u=0,d=!1,f=!1,p=()=>qu.outCubic(Uu(u/Xf))*(1-qu.inCubic(Uu((u-ep)/.6))),m=()=>Math.sin(u*2.6)*1.4*Ku(.2,.6,u),h=()=>{let e=p(),t=[];for(let n=0;n<=12;n++){let r=n/12;t.push([Math.sin(r*3.2)*2.2*r+m()*r*r,(1-e)*tp*1.1-r*tp])}return t},g=()=>qu.outBack(Uu((u-Zf)/.30000000000000004),1.4);return{update(e){u+=e;let p=Math.min(1,e*120),m=h()[12];if(!f){f=!0;for(let e=0;e<8;e++)a.spawn(J.GRIT,i.range(-3,3),-1,i.range(-40,40),-i.range(40,100),i.range(.5,.8),i.pick([t[2],t[3]]),1);for(let e=0;e<3;e++)a.spawn(J.DUST,i.range(-3,3),-1,i.sign()*i.range(10,30),-i.range(4,10),i.range(.4,.6),t[3],i.range(1.5,2.5))}if(u>Xf&&u<Zf&&i.chance(.3*p)){let e=i.range(0,Hu),n=i.range(14,26),o=m[0]+Math.cos(e)*n,s=m[1]-3+Math.sin(e)*n*.8;a.spawn(J.STREAK,o,s,(m[0]-o)*3.4,(m[1]-3-s)*3.4,i.range(.18,.26),i.chance(.5)?r[2]:t[6])}if(!d&&u>=.93){d=!0,o.add(m[0],m[1]-3,22,q,.45,.08),o.add(m[0],m[1]-3,70,r[2],.5,.8);for(let e=0;e<16;e++){let e=i.range(0,Hu),n=i.range(40,120);a.spawn(J.MOTE,m[0],m[1]-3,Math.cos(e)*n,Math.sin(e)*n-20,i.range(.4,.8),i.chance(.5)?r[3]:t[7],.7)}for(let e=0;e<5;e++)a.spawn(J.STAR,m[0]+i.range(-10,10),m[1]-i.range(0,14),0,-6,i.range(.3,.6),r[3],i.range(1,2.4),i.range(0,.3))}u>Qf&&u<ep&&i.chance(.13*p)&&c.push({x:i.range(-22,22),y:-i.range(2,36),t0:u,life:Math.min(i.range(.7,1.1),Yf.duration-.05-u),L:i.chance(.35)?3:2,seed:i.next()*9}),u>.9500000000000001&&u<ep&&i.chance(.35*p)&&a.spawn(J.EMBER,i.range(-20,20),-i.range(0,8),i.range(-6,6),-i.range(25,55),Math.min(i.range(.6,1.1),Yf.duration-.05-u),i.chance(.6)?t[6]:r[2],i.chance(.3)?2:1);for(let e=c.length-1;e>=0;e--)u-c[e].t0>c[e].life&&c.splice(e,1);for(let e of l)if(!e.gone&&u>=e.at){e.gone=!0;let t=Math.PI/2-.15,n=Math.sin(t)*Math.cos(e.az);s.push({x:m[0]+n*10*.6,y:m[1]-3-Math.cos(t)*10*.6,vx:n*30+i.range(-10,10),vy:-i.range(25,45),a:Math.atan2(-Math.cos(t),n),va:i.range(-5,5),fl:0,vf:i.range(5,9),life:Math.min(i.range(.75,1),Yf.duration-.45-u),max:0}),s[s.length-1].max=s[s.length-1].life}for(let t=s.length-1;t>=0;t--){let r=s[t];(r.life-=e)<=0?(a.spawn(J.STAR,r.x,r.y,0,-8,Math.min(.35,Yf.duration-.05-u),n[3],1.8),s.splice(t,1)):(r.vx-=r.vx*1.5*e,r.vy-=r.vy*.8*e+10*e,r.x+=r.vx*e+Math.sin(r.fl)*12*e,r.y+=r.vy*e,r.a+=r.va*e,r.fl+=r.vf*e)}a.update(e),o.update(e)},drawBack(e){let n=Ku(.9,1.25,u)*(1-Ku(2.1999999999999997,2.9,u)),i=h()[12];for(let r=0;r<70;r+=7)e.glow(0,-r,22,t[5],.12*n*(1-r/80));let o=Uu((u-Qf+.12)/.6);o>0&&o<1&&yd(e,0,.5,6+30*qu.outCubic(o),.18,Math.max(1,3*(1-o)),1.1-o,[t[3],t[5],r[2],r[3]],e=>Math.sin(e)<0);let s=6+16*Ku(0,.8,u);for(let n=Math.floor(-s);n<=s;n++){let r=Math.abs(n)/s,i=Math.sqrt(1-r)*Ku(0,.4,u)*(1-Ku(ep,3,u));e.dot(n,0,r<.3?t[6]:r<.65?t[5]:t[4],i),n%5==0&&e.glow(n,0,8,t[5],.2*i*(1-r))}if(u>.7)for(let t of l)Math.sin(t.az)<0&&!t.gone&&_(e,t,i);a.draw(e,`back`)},draw(e){let i=h(),d=i[12];if(p()>.02){for(let n=1;n<i.length;n++){let[r,a]=i[n-1],[o,s]=i[n];s>0||(e.line(r,a,o,s,t[5]),e.line(r+1,a,o+1,s,t[3]))}for(let[n,r,a]of[[4,-1,.1],[7,1,.22]]){let o=qu.outBack(Uu((u-a-.12)/.3),1.6)*(1-Ku(ep,2.9,u)*.4),[s,c]=i[n];if(o<=0||c>-1)continue;let l=r<0?-2.6+.4*(1-o):-.55-.4*(1-o);qf(e,s+Math.cos(l)*6*o,c+Math.sin(l)*6*o,12*o,3.4,l,.25,[t[1],t[3],t[5],t[6]])}if(u>.31999999999999995&&u<.9500000000000001){let t=Uu((u-Xf+.1)/.33),i=2+2.5*t,a=3.5+5*t;e.ellipse(d[0],d[1]-a*.6,i,a,(e,t)=>Math.cos(t)<-.2?n[2]:e>.7?n[0]:n[1]),e.glow(d[0],d[1]-a*.6,8+8*t,r[2],.25*t)}}for(let t of l)Math.sin(t.az)>=0&&!t.gone&&u>.7&&_(e,t,d);if(u>.93&&u<2.6999999999999997){let n=.85+.15*Math.sin(u*9),i=1-Ku(2.1,2.6999999999999997,u),a=d[1]-4;e.circle(d[0],a,3.3*i,r[1]),e.circle(d[0]-.5,a-.5,2.2*i,r[2]),e.px(d[0]-1,a-1,r[3]),e.glow(d[0],a,16*n,r[2],.5*i),e.glow(d[0],a,34,t[5],.2*i)}let f=u-Qf+.12;f>0&&f<.16&&_d(e,d[0],d[1]-3,10*(1-f/.16),r[3],r[2],.6);for(let t of s)qf(e,t.x,t.y,6,2.2,t.a,t.fl,[n[0],n[1],n[2],n[3]],Math.min(1,t.life/.3));for(let n of c){let r=(u-n.t0)/n.life;rp(e,n.x+Math.sin(r*5+n.seed)*2,n.y-r*24,n.L,t,Math.sin(Math.PI*r),Math.sin(r*14+n.seed)>.8)}a.draw(e,`front`),o.draw(e)}};function _(e,t,r){let i=g(),a=Wu(.15,Math.PI/2-.2,i),o=Math.sin(a)*Math.cos(t.az),s=Math.sin(a)*Math.sin(t.az),c=-Math.cos(a),l=Wu(8,12,i),u=l*Math.hypot(o,c),d=Math.atan2(c,o),f=s<0,p=r[1]-3;u<1.5||qf(e,r[0]+o*l*.5,p+c*l*.5,u+1,3+(1-Math.abs(s))*.8,d,f?.9:.2,f?[n[0],n[0],n[1],n[2]]:[n[0],n[1],n[2],n[3]])}}var ap=t({create:()=>pp,meta:()=>op}),op={name:`Firework burst`,desc:`A shell climbs, slows and bursts into a sphere of coloured trailing stars round a gold core; they droop, crackle into white pops and fade, leaving glitter.`,tags:[`firework`,`celebration`,`sparkle`,`sky`,`burst`,`one-shot`],size:[240,248],origin:[120,100],duration:3.6,loop:!1,fps:30,bg:`sky`,options:{palette:[`#3d0a33`,`#701560`,`#b0228f`,`#f53cd1`,`#ff86e6`,`#ffd2f6`,`#ffffff`],core:[`#4a2c08`,`#86520c`,`#c48412`,`#f0b424`,`#ffe066`,`#fff6c4`,`#ffffff`],seed:9}},sp=.42,cp=72,lp=2.6,up=88,dp=.34,fp=.22;function pp(e){let t=rd(e.palette,7),n=rd(e.core,7),r=new Ju(e.seed),i=new pd({rng:r,sparks:[n[6],n[5],n[4],n[3]]}),a=new gd,o=[],s=[],c=0,l=!1,u=(e,t,n,i,a)=>{for(let s=0;s<e;s++){let e=r.range(-1,1),s=r.range(0,Hu),c=Math.sqrt(1-e*e),l=t*r.range(.93,1.05);o.push({x:0,y:0,vx:Math.cos(s)*c*l,vy:Math.sin(s)*c*l,life:r.range(i[0],i[1]),age:0,ramp:n,first:a,big:r.chance(.2),pts:[],acc:r.next(),seed:r.range(0,100)})}};return{update(e){if(c+=e,c<sp){let t=cp*(1-qu.outCubic(c/sp));r.chance(50*e)&&i.spawn(J.SPARK,r.range(-.5,.5),t+2,r.range(-25,25),r.range(20,70),r.range(.15,.35)),r.chance(14*e)&&i.spawn(J.VAPOUR,r.range(-1,1),t+3,r.range(-3,3),r.range(5,15),r.range(.5,.8),K(`#4a4458`),r.range(1.5,2.5))}if(!l&&c>=sp){l=!0,a.add(0,0,110,t[4],.6,1.5),a.add(0,0,30,q,.5,.07),u(66,236,t,[1.35,1.9],n),u(26,120,n,[1,1.4],n);for(let e=0;e<7;e++){let e=r.range(0,Hu),t=r.range(0,8);i.spawn(J.VAPOUR,Math.cos(e)*t,Math.sin(e)*t,Math.cos(e)*r.range(10,30),Math.sin(e)*r.range(10,30),r.range(2.2,3),K(`#4a4458`),r.range(6,11))}for(let e=0;e<24;e++){let e=r.range(0,Hu),t=r.range(40,140);i.spawn(J.SPARK,0,0,Math.cos(e)*t,Math.sin(e)*t,r.range(.15,.35))}}for(let t=o.length-1;t>=0;t--){let a=o[t];a.age+=e;let l=a.age/a.life;if(l>=1){for(let e=0;e<2+ +!!a.big;e++)s.push({x:a.x+r.range(-3,3),y:a.y+r.range(-3,3),t0:c+r.range(0,.18),life:r.range(.06,.12),c:r.chance(.6)?q:a.ramp[5]});o.splice(t,1)}else{for(a.vx-=a.vx*lp*e,a.vy-=a.vy*lp*e-up*e,a.x+=a.vx*e,a.y+=a.vy*e,a.pts.push(a.x,a.y,c);a.pts.length>3&&c-a.pts[2]>dp;)a.pts.splice(0,3);for(a.acc+=e*(l<.25?4:11);a.acc>1;a.acc--)i.spawn(J.STAR,a.x,a.y,a.vx*.15+r.range(-6,6),a.vy*.15+r.range(0,10),r.range(.35,.8),r.chance(.5)?n[5]:q,r.chance(.15)?r.range(1,1.6):.5)}}for(let e=s.length-1;e>=0;e--)c>s[e].t0+s[e].life&&s.splice(e,1);i.update(e),a.update(e)},drawBack(e){i.draw(e,`back`)},draw(e){if(c<sp){let t=c/sp,r=cp*(1-qu.outCubic(t));e.line(0,r,0,r+3+6*(1-t),e=>e<.3?n[5]:n[3]),e.px(0,r,q),e.glow(0,r,7,n[4],.5)}for(let t of o){let n=t.age/t.life,r=t.pts,i=r.length/3;for(let a=i-1;a>0;a--){let i=(c-r[a*3+2])/dp;if(i>=1)break;let o=t.age-(c-r[a*3+2])<fp?t.first:t.ramp,s=i<.3?o[5]:i<.6?o[4]:o[3];e.line(r[a*3],r[a*3+1],r[a*3-3],r[a*3-2],s,(1-i)**.8*(1.3-n*.6))}if(n>.72&&Math.sin(c*60+t.seed)<-.2)continue;let a=t.age<fp?t.first:t.ramp,o=t.age<.04?q:n<.55?a[t.age<fp?5:6]:a[5];if(e.px(t.x,t.y,o),t.big&&n<.6&&t.age>.06)for(let[n,r]of[[1,0],[-1,0],[0,1],[0,-1]])e.px(t.x+n,t.y+r,a[5]);e.glow(t.x,t.y,t.big?7:5,a[4],(t.big?.7:.5)*(1-n*.6)*Math.min(1,t.age/.2))}for(let n of s){let r=(c-n.t0)/n.life;r<0||r>1||_d(e,n.x,n.y,2.6*Math.sin(Math.PI*r),n.c,ed(n.c,t[3],.5),.5)}let r=c-sp;if(r>=0&&r<.28){let i=r/.28;mp(e,0,0,32*(1-i)**1.3,i*.6,t,n),r<.07&&e.circle(0,0,2.6-r*20,q)}i.draw(e,`front`),a.draw(e)}}}function mp(e,t,n,r,i,a,o){if(!(r<1)){for(let s=0;s<8;s++){let c=s%2==1,l=i+s*Hu/8,u=c?r*.42:r,d=Math.cos(l),f=Math.sin(l);for(let r=0;r<=u;r+=.5){let i=r/u;e.dot(t+d*r,n+f*r,c?i<.5?o[5]:o[4]:i<.3?q:i<.65?a[5]:a[4],i<.7?1:1-(i-.7)/.35)}}e.glow(t,n,4+r*1.2,a[4],.3),e.glow(t,n,2+r*.3,q,.25)}}function hp({name:e,desc:t,tags:n,duration:r,options:i}){return{name:e,desc:t,tags:[`transition`,`screen`,...n,`one-shot`],size:[320,180],origin:[0,0],duration:r,loop:!1,fps:30,bg:`sky`,options:{color:`#0b0a10`,seed:1,...i}}}var gp=class extends Ad{inside(e,t){let n=this.fromX(e+.5,t+.5),r=this.fromY(e+.5,t+.5);return n>=0&&r>=0&&n<320&&r<180}put(e,t,n,r){this.inside(e,t)&&super.put(e,t,n,r)}add(e,t,n,r){this.inside(e,t)&&super.add(e,t,n,r)}blendPx(e,t,n,r){this.inside(e,t)&&super.blendPx(e,t,n,r)}},_p=new WeakMap;function vp(e){let t=_p.get(e);return t||_p.set(e,t=new gp(e.frame)),t.reset(),t.tx=e.tx,t.ty=e.ty,t.fx=e.fx,t.cs=e.cs,t.sn=e.sn,t.fade=e.fade,t.lightK=e.lightK,t.layer=e.layer,t}var yp=e=>e.sn===0&&e.cs===1,bp=e=>e.fx>0?Math.floor(e.tx+.5):Math.floor(e.tx-.5);function xp(e,t,n,r,i,a){if(!yp(e))return e.rect(t,n,r,i,a);let o=Math.round(t),s=Math.round(t+r),c=Math.round(n),l=Math.round(n+i),u=e.fx,d=bp(e);for(let t=c;t<l;t++){let n=Math.floor(e.ty+t+.5);for(let t=o;t<s;t++)e.put(d+u*t,n,a,1)}}function Sp(e,t,n,r=1){let i=1/0,a=-1/0;for(let[,e]of t)i=Math.min(i,e),a=Math.max(a,e);let o=Math.max(0,Math.ceil(i-.5)),s=Math.min(179,Math.floor(a-.5)),c=t.length,l=typeof n==`function`;for(let i=o;i<=s;i++){let a=i+.5,o=1/0,s=-1/0;for(let e=0,n=c-1;e<c;n=e++){let[r,i]=t[e],[c,l]=t[n];if(i>a==l>a)continue;let u=r+(a-i)*(c-r)/(l-i);u<o&&(o=u),u>s&&(s=u)}let u=Math.max(0,Math.ceil(o-.5)),d=Math.min(319,Math.floor(s-.5));if(yp(e)){let t=e.fx,i=bp(e),o=Math.floor(e.ty+a);for(let s=u;s<=d;s++){let c=l?n(s+.5,a):n;c&&e.put(i+t*s,o,c,r)}}else for(let t=u;t<=d;t++){let o=l?n(t+.5,a):n;o&&e.dot(t,i,o,r)}}}var Cp=t({create:()=>Rp,meta:()=>wp}),wp=hp({name:`Shatter wipe`,desc:`A dark glass pane drops over the screen and bounces; cracks race out from an impact with a flash, then it bursts into tumbling glass shards with lit edges that fall away.`,tags:[`shatter`,`glass`,`break`,`shards`,`wipe`],duration:2.8,options:{palette:[`#0c1430`,`#162c5c`,`#1f4f94`,`#2f7fcc`,`#58b4ec`,`#9bdcff`,`#d8f4ff`,`#ffffff`],seed:2}}),Tp=wp.duration,Ep=.55,Dp=360/(Ep*Ep),Op=.3,kp=1.32,Ap=1.62,jp=520,Mp=-.6,Np=-.8,Pp=[-.42,-.56,.71],Fp=(()=>{let e=[],t=Ep,n=Dp*Ep*Op;for(let r=0;r<3;r++)e.push({t0:t,v:n,T:2*n/Dp}),t+=2*n/Dp,n*=Op;return e})();function Ip(e){if(e<Ep)return-180+.5*Dp*e*e;for(let t of Fp)if(e<t.t0+t.T)return-(t.v*(e-t.t0)-.5*Dp*(e-t.t0)**2);return 0}function Lp(e){let t=320*e.range(.4,.6),n=180*e.range(.36,.54),r=[0,9,21,37,58,86,122,168,232],i=Array.from({length:13},(t,n)=>(n+e.range(-.3,.3))/13*Hu),a=i.map(()=>e.range(800,1300)),o=i.map(i=>r.map((r,a)=>{if(!a)return[t,n];let o=r*e.range(.84,1.16),s=i+e.range(-.07,.07);return[t+Math.cos(s)*o,n+Math.sin(s)*o]})),s=(t,n)=>{let r=n[0]-t[0],i=n[1]-t[1],a=Math.hypot(r,i)||1,o=a>18?2:1,s=[t];for(let n=1;n<=o;n++){let c=n/(o+1)+e.range(-.08,.08),l=e.range(-1,1)*Math.min(3,a*.07);s.push([t[0]+r*c-i/a*l,t[1]+i*c+r/a*l])}return s.push(n),s},c=o.map(e=>e.slice(0,-1).map((t,n)=>s(t,e[n+1]))),l=o.map((e,t)=>e.map((e,n)=>n?s(e,o[(t+1)%13][n]):null)),u=o.map(()=>r.map((t,n)=>n<=2||n===r.length-1||e.chance(.78-.07*n))),d=[],f=(e,r,i)=>kp+Math.hypot(r-t,i-n)/a[e],p=(e,t)=>{for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.ceil(Math.hypot(a-r,o-i)*2);for(let e=0;e<s;e++){let n=r+(a-r)*e/s,c=i+(o-i)*e/s;n>=0&&c>=0&&n<320&&c<180&&d.push({x:Math.floor(n),y:Math.floor(c),t0:t(n,c)})}}};for(let e=0;e<13;e++)for(let t of c[e])p(t,(t,n)=>f(e,t,n));for(let t=0;t<13;t++)for(let n=1;n<r.length-1;n++){if(!u[t][n])continue;let r=(t+1)%13,i=l[t][n],a=Math.max(f(t,...o[t][n]),f(r,...o[r][n]))+e.range(.02,.07),[s,c]=i[0];p(i,(e,t)=>a+Math.hypot(e-s,t-c)/420)}d.sort((e,t)=>e.t0-t.t0);let m=[];for(let i=0;i<13;i++)for(let a=0,o;a<r.length-1;a=o+1){for(o=a;!u[i][o+1];o++);let r=(i+1)%13,s=e=>c[e].slice(a,o+1).flatMap((e,t)=>t?e.slice(1):e),d=[...s(i),...l[i][o+1].slice(1),...s(r).reverse().slice(1)];a?d.push(...l[i][a].slice().reverse().slice(1,-1)):d.pop();let f=1/0,p=1/0,h=-1/0,g=-1/0,_=0,v=0;for(let[e,t]of d)f=Math.min(f,e),h=Math.max(h,e),p=Math.min(p,t),g=Math.max(g,t),_+=e,v+=t;if(h<0||g<0||f>=320||p>=180)continue;_=(Uu(f,0,320)+Uu(h,0,320))/2,v=(Uu(p,0,180)+Uu(g,0,180))/2;let y=Math.hypot(_-t,v-n);m.push({pts:d,lp:d.map(([e,t])=>[e-_,t-v]),cx:_,cy:v,d:y,r:Math.hypot(h-f,g-p)/2,tb:Ap+y/jp+e.range(0,.04)})}return{Ix:t,Iy:n,cracks:d,cells:m}}function Rp(e){let t=rd(e.palette,8),n=K(e.color),r=new Ju(e.seed),i=Lp(r),{Ix:a,Iy:o}=i,s=new pd({rng:r,sparks:[t[7],t[6],t[5],t[4]],haze:t[5]}),c=new hd,l=new gd,u=0,d=-1,f=!1,p=!1,m=Tp-.05,h=(e,n,i,a,o,s,l,d)=>{for(let f=0;f<i;f++){let i=Math.atan2(o,a)+r.range(-s,s),f=r.range(l,d),p=Math.min(r.range(.6,1.2),m-u);p>.2&&c.add({kind:md.SHARD,x:e,y:n,vx:Math.cos(i)*f,vy:Math.sin(i)*f,g:.8,drag:.6,life:p,a:r.range(0,Hu),va:r.range(-20,20),s:r.range(1.5,3.5),c:r.pick([t[7],t[6],t[5]])})}},g=(e,n,i=r.range(1,2.4))=>s.spawn(J.STAR,e,n,r.range(-8,8),r.range(-10,4),Math.min(r.range(.3,.6),m-u),r.chance(.5)?q:t[6],i);return{update(e){for(u+=e;d+1<Fp.length&&u>=Fp[d+1].t0;){let e=Fp[++d].v/Fp[0].v;if(!(e<.05)){for(let n=0;n<5;n++)l.add(320*(n+.5)/5,178,70,t[5],.5*e,.35);for(let t=0;t<Math.round(26*e);t++)h(r.range(4,316),179,1,r.range(-.4,.4),-1,.5,120*e,330*e);for(let t=0;t<Math.round(9*e);t++)g(r.range(8,312),180-r.range(2,10))}}if(!f&&u>=kp){f=!0,l.add(a,o,90,t[5],.8,.35),l.add(a,o,34,q,.9,.1),h(a,o,16,0,-1,Math.PI,60,240);for(let e=0;e<5;e++)s.spawn(J.VAPOUR,a,o,r.range(-40,40),r.range(-40,30),r.range(.35,.6),t[6],r.range(2,3.5))}if(u>kp&&u<Ap&&r.chance(.12)){let e=i.cracks[r.int(0,i.cracks.length-1)];e.t0<u&&g(e.x,e.y,r.range(.6,1.6))}if(!p&&u>=Ap){p=!0,l.add(a,o,170,t[4],.55,.5),l.add(a,o,60,q,.8,.14),h(a,o,46,0,-1,Math.PI,90,340);for(let e=0;e<14;e++){let e=r.range(0,Hu),n=r.range(30,110);s.spawn(J.VAPOUR,a+Math.cos(e)*4,o+Math.sin(e)*4,Math.cos(e)*n,Math.sin(e)*n,r.range(.45,.8),r.chance(.6)?t[6]:t[5],r.range(3,6))}}for(let t of i.cells){if(!t.broke&&u>=t.tb){t.broke=!0;let e=t.cx-a,n=t.cy-o,i=Math.hypot(e,n)||1,s=r.range(40,130)*(1.15-Math.min(1,t.d/260));t.vx=e/i*s+r.range(-15,15),t.vy=n/i*s*.6-r.range(20,90),t.a=0,t.va=r.range(-2.5,2.5)*(1+20/(t.r+10)),t.phi=0,t.vphi=r.sign()*r.range(3,9),t.psi=r.range(0,Hu),t.z=0,t.vz=r.range(.25,.7),t.g=r.range(.85,1.1),t.edgeOn=!1,h(t.cx,t.cy,t.r>24?4:2,t.vx,t.vy,1.2,60,220),r.chance(.15)&&g(t.cx+r.range(-4,4),t.cy+r.range(-4,4))}if(!t.broke||t.gone)continue;t.vy+=950*t.g*e,t.vx-=t.vx*.3*e,t.cx+=t.vx*e,t.cy+=t.vy*e,t.a+=t.va*e,t.phi+=t.vphi*e,t.z+=t.vz*e;let n=Math.abs(Math.cos(t.phi))<.2;n&&!t.edgeOn&&u<m-.3&&g(t.cx,t.cy,r.range(1.4,2.6)),t.edgeOn=n,t.cy-t.r/(1+t.z)>182&&(t.gone=!0)}s.update(e),c.update(e),l.update(e)},draw(e){let r=vp(e);if(u<Ap){let s=Ip(u)+180,c=Math.min(180,Math.floor(s));if(c>0){xp(e,0,0,320,c,n);let i=1-Ku(.98,1.22,u),a=s-180;if(i>0){for(let[n,r,o]of[[0,16,.05],[22,3,.1],[30,1,.12]])for(let s=0;s<c;s++){let c=320*.18+n+(180-(s-a))*.7;for(let n=Math.max(0,Math.floor(c-r/2));n<Math.min(320,Math.ceil(c+r/2));n++)e.blend(n+.5,s+.5,t[6],o*i)}let n=i>.66?0:i>.33?1:2;for(let[r,i]of[[1,t[6-n*2]],[2,t[4-n]],[3,t[Math.max(1,2-n)]]])c-r>=0&&c-r<180&&xp(e,0,c-r,320,1,i);let o=320*Uu(u/.8)*1.2-20;for(let n=0;n<320;n++){let r=Math.max(0,1-Math.abs(n-o)/28);r>0&&c-1<180&&(e.px(n,c-1,r>.5?q:t[6]),e.light(n,c-1,t[6],.5*r));for(let a=0;a<14&&c+a<180;a++)e.light(n,c+a,t[5],.3*i*(1-a/14)**2*(.6+.8*r))}u<.8&&o>0&&o<320&&c-1<180&&_d(r,o,c-1,6,t[6],t[4],.5)}}if(u>=kp){for(let n of i.cracks){if(n.t0>u)break;let r=u-n.t0;n.x+1<320&&n.y+1<180&&e.px(n.x+1,n.y+1,t[1]),e.px(n.x,n.y,r<.04?q:r<.18?t[6]:t[5]),r<.3&&e.light(n.x,n.y,t[5],.55*(1-r/.3))}let n=(u-kp)/.22;n<1&&(vd(r,a,o,30*(1-n)**1.5,1-n,t),r.glow(a,o,50,q,.7*(1-n)));let s=(u-1.55)/.07;if(s>0)for(let n of i.cracks)e.px(n.x,n.y,q),e.light(n.x,n.y,t[6],.4*s)}}else{let a=i.cells.filter(e=>e.broke&&!e.gone).sort((e,t)=>t.z-e.z);for(let a of i.cells)a.broke||zp(r,e,a,t,n,!0);for(let i of a)zp(r,e,i,t,n,!1)}c.draw(r),s.draw(r),l.draw(r)}}}function zp(e,t,n,r,i,a){let o,s=i,c=!1,l=0;if(a)o=n.pts;else{let e=Math.cos(n.phi),t=Math.sin(n.phi),a=Math.cos(n.psi),u=Math.sin(n.psi),d=Math.cos(n.a),f=Math.sin(n.a),p=1/(1+n.z);o=n.lp.map(([t,r])=>{let i=t*a+r*u,o=(-t*u+r*a)*e,s=i*a-o*u,c=i*u+o*a;return[n.cx+(s*d-c*f)*p,n.cy+(s*f+c*d)*p]});let m=u*t,h=-a*t,g=e,_=m*d-h*f,v=m*f+h*d;l=Math.abs(_*Pp[0]+v*Pp[1]+g*Pp[2])**6;let y=Uu(1-Math.abs(e)/.3)**2;s=ed(ed(i,r[2],.12+.4*l),r[3],.55*y),c=Math.abs(e)<.2,Math.abs(e)*n.r<1.5&&(s=r[5])}Sp(t,o,s);let u=0;for(let e=0,t=o.length-1;e<o.length;t=e++)u+=o[t][0]*o[e][1]-o[e][0]*o[t][1];let d=u>0?1:-1;for(let t=0,n=o.length-1;t<o.length;n=t++){let[i,s]=o[n],[u,f]=o[t],p=u-i,m=f-s,h=Math.hypot(p,m);if(h<.5)continue;let g=m/h*d,_=-p/h*d,v=g*Mp+_*Np;a?e.line(i,s,u,f,v>0?r[5]:r[4]):v>.2||c?(e.line(i-g,s-_,u-g,f-_,r[4]),e.line(i,s,u,f,l>.5||c?q:r[6]),e.glow((i+u)/2,(s+f)/2,Math.min(12,4+h*.3),r[5],.12+.3*l)):e.line(i,s,u,f,v>-.3?r[4]:r[2])}}[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(e=>(e+.5)/16);var Bp=[[1,0],[-1,0],[0,1],[0,-1]],Vp=[[`..#..`,`.#.#.`,`#.#.#`,`..#..`,`.###.`,`..#..`,`.#.#.`],[`#...#`,`.#.#.`,`..#..`,`.###.`,`..#..`,`.#.#.`,`#...#`],[`#....`,`##...`,`#.#..`,`#..#.`,`#.#..`,`##...`,`#....`],[`..#..`,`#.#.#`,`.###.`,`..#..`,`..#..`,`.#.#.`,`#...#`],[`#.#.#`,`#.#.#`,`#####`,`..#..`,`..#..`,`..#..`,`.###.`],[`#...#`,`##.##`,`#.#.#`,`#...#`,`#.#.#`,`##.##`,`#...#`],[`..#..`,`.#.#.`,`#...#`,`.#.#.`,`..#..`,`..#..`,`..#..`],[`#..#.`,`#.#..`,`##...`,`#....`,`##...`,`#.#..`,`#..#.`]];function Hp(e,t,n,r,i,a=1,o=0){let s=Vp[(t%Vp.length+Vp.length)%Vp.length],c=Math.round(n)-2,l=Math.round(r)-3;if(o)for(let[t,n]of Bp)e.sprite(s,{},c+t,l+n,{tint:o,a});e.sprite(s,{},c,l,{tint:i,a})}var Up=t({create:()=>Jp,meta:()=>qp}),Wp=-28,Gp=.22,Kp=9,qp={name:`Mana burst`,desc:`Energy rushes into a point and blows out in a white flash and rings, flinging glowing runes that flare and pop into sparks one after another.`,tags:[`arcane`,`burst`,`mana`,`rune`,`nova`,`magic`,`ground`,`one-shot`],size:[208,150],origin:[104,124],duration:1.8,loop:!1,fps:30,bg:`ground`,options:{palette:id.arcane,seed:9}};function Jp(e){let t=rd(e.palette,8),n=new Ju(e.seed),r=new pd({rng:n,ground:()=>0,sparks:[q,t[6],t[5],t[4]]}),i=new gd,a=Array.from({length:Kp},(e,t)=>{let r=t/Kp*Hu+n.range(-.25,.25)-Math.PI/2,i=n.range(150,210);return{g:t,x:0,y:Wp,vx:Math.cos(r)*i,vy:Math.sin(r)*i*(Math.sin(r)>0?.42:.85),pop:.64+t*.065+n.range(0,.05),popped:!1,ph:n.range(0,Hu)}}),o=[],s=0,c=!1;return{update(e){if(s+=e,s<.19)for(let e=0;e<2;e++){let e=n.range(0,Hu),i=n.range(24,52),a=n.range(.12,.18),o=i*3/(Math.exp(3*a)-1),s=Math.cos(e)*i,c=Math.min(-2,Wp+Math.sin(e)*i*.85),l=Math.hypot(s,c-Wp)||1;r.spawn(J.STREAK,s,c,-s/l*o,(Wp-c)/l*o,a,n.chance(.5)?t[6]:t[5])}if(s>=Gp&&!c){c=!0,i.add(0,-40,96,t[5],1,.5),i.add(0,Wp,40,q,.9,.1);for(let e=0;e<96;e++){let e=n.range(0,Hu),i=n.range(100,250),a=Math.sin(e)>0?.45:1;r.spawn(n.chance(.65)?J.MOTE:J.STAR,0,Wp,Math.cos(e)*i,Math.sin(e)*i*a,n.range(.25,.55),n.pick([q,t[6],t[5]]),n.range(.8,1.8))}for(let e=0;e<20;e++){let e=n.range(0,Hu),t=n.range(130,280);r.spawn(J.SPARK,0,Wp,Math.cos(e)*t,Math.sin(e)*t,n.range(.2,.45))}}if(c){for(let c of a)if(!c.popped&&(c.vx-=c.vx*4.2*e,c.vy-=c.vy*4.2*e+8*e,c.x+=c.vx*e,c.y+=c.vy*e,n.chance(.35)&&r.spawn(J.MOTE,c.x+n.range(-1.5,1.5),c.y,c.vx*.2+n.range(-10,10),c.vy*.2-n.range(5,25),n.range(.2,.4),t[5],.5),s>=c.pop)){c.popped=!0,o.push({t:s,x:c.x,y:c.y}),i.add(c.x,c.y,34,t[5],.9,.22),i.add(c.x,c.y,12,q,.8,.06);for(let e=0;e<9;e++){let e=n.range(0,Hu),t=n.range(70,200);r.spawn(J.SPARK,c.x,c.y,Math.cos(e)*t,Math.sin(e)*t-40,n.range(.15,.4))}for(let e=0;e<5;e++){let i=n.range(0,Hu),a=n.range(20,80);r.spawn(e%2?J.STAR:J.MOTE,c.x,c.y,Math.cos(i)*a,Math.sin(i)*a-20,n.range(.3,.6),n.pick([q,t[6]]),n.range(.8,1.6))}}}r.update(e),i.update(e)},drawBack(e){let n=s<Gp?s/Gp*.4:Math.max(0,1-(s-Gp)/1.1);n>0&&e.glow(0,-1,50,t[4],.3*n)},draw(e){if(s<Gp){let n=s/Gp,r=1+3.5*n*n;e.circle(0,Wp,r+1.2,t[4]),e.circle(0,Wp,r,t[6]),e.circle(0,Wp,r*.5,q),e.glow(0,Wp,10+20*n,t[5],.4+.4*n);let i=Uu((s-Gp*.35)/(Gp*.65));i>0&&i<1&&e.ring(0,Wp,r+2+16*(1-qu.outCubic(i)),1,i>.6?q:t[6],1-i*.5)}else{let n=(s-Gp)/.6;if(n<1){let r=qu.outCubic(n);n<.12&&(e.circle(0,Wp,12*(1-n/.12)+2,t[5]),e.circle(0,Wp,12*(1-n/.12),q)),n<.32&&vd(e,0,Wp,30*(1-n/.32)+4,1-n/.32,t),e.ring(0,Wp,4+62*r,Math.max(1,5*(1-n)),n<.2?q:t[6],(e,t)=>Wp+Math.sin(t)*(4+62*r)>0?0:1.2-n),e.ring(0,Wp,2+38*qu.outCubic(Math.min(1,n*1.4)),Math.max(1,2*(1-n)),t[5],(e,t)=>Wp+Math.sin(t)*40>0?0:1-n),e.glow(0,Wp,60*(.4+.6*r),t[5],.9*(1-n))}}for(let n of a){if(!c||n.popped)continue;let r=n.pop-s,i=s-Gp<.08||r<.06,a=Math.sin(s*9+n.ph)*.6;Hp(e,n.g,n.x,n.y+a,i?q:t[6],1,i?t[4]:t[3]),e.glow(n.x,n.y+a,10,t[5],i?.7:.35),r<.06&&_d(e,n.x,n.y+a,3+4*(1-r/.06),t[6],t[5],.5)}for(let n of o){let r=(s-n.t)/.32;r>=1||(r<.35&&vd(e,n.x,n.y,11*(1-r/.35)+2,1-r/.35,t),e.ring(n.x,n.y,2+11*qu.outCubic(r),Math.max(1,2*(1-r)),r<.3?q:t[6],1.15-r))}r.draw(e),i.draw(e)}}}K(`#0d0a12`),K(`#1a1422`);function Yp(e,t,n,{len:r=[7,10],w:i=[1.5,2.1],fwd:a=1.8,back:o=.6,jag:s=1,jit:c=.18}={}){return Array.from({length:t},(l,u)=>{let d=n+u/t*Hu+e.range(-c,c),f=Math.cos(d-n);return{a:d,len:e.range(r[0],r[1])*(1+a*Math.max(0,f)**3+o*Math.max(0,-f)**3)*(u%2?s:1),w:e.range(i[0],i[1])*(u%2?Math.sqrt(s):1)}})}function Xp(e,t,n,r,i,a,[o,s,c,l],u=1,d=2.4){for(let d=0;d<3;d++)for(let f of r){let r=Math.cos(f.a),p=Math.sin(f.a),m=f.len*i;for(let i=0;i<=m&&!(d===2&&i>m*.55);i+=.5){let h=f.w*a*(1-i/m)*Math.min(1,.5+i/3),g=d===0?h+.8:d===1?h:h*.45,_=d===0?o:d===1?i<m*.35?c:s:l;for(let a=-g;a<=g;a+=.5)e.dot(t+r*i-p*a,n+p*i+r*a,_,u)}}let f=d*i*Math.sqrt(a);e.circle(t,n,f+.8,c,u),e.circle(t,n,f,l,u)}function Zp(e,t,n,r,i,a,o,s,c=s,l=1,u=1,d=1/0){if(r<=0||l<=0)return;let f=Hu/a.length;for(let p of a){let a=f*(1-p.gap*o)+.02,m=r*(1+p.dr*o),h=Math.max(4,Math.ceil(m*a*1.8));for(let r=0;r<=h;r++){let f=r/h,g=p.a+(f-.5)*a,_=Math.max(.5,i*(p.w??1)*(1-o*Math.abs(2*f-1)**1.6)),v=Math.cos(g),y=Math.sin(g);for(let r=-_/2;r<=_/2+.01;r+=.5)n+y*(m+r)*u<d&&e.dot(t+v*(m+r),n+y*(m+r)*u,r>-.26?s:c,l)}}}var Qp=t({create:()=>nm,meta:()=>$p}),$p={name:`Critical hit`,desc:`A critical hit: a jagged starburst slams in white and overshoots, a ring breaks into flying arcs, sparks streak off, shards tumble to the floor under a big flare.`,tags:[`impact`,`hit`,`crit`,`critical`,`combat`,`directional`,`one-shot`],size:[216,136],origin:[84,106],duration:.9,loop:!1,fps:30,bg:`ground`,options:{palette:[`#2a0510`,`#5c0a1c`,`#a3142a`,`#e0302c`,`#ff7a2a`,`#ffc23d`,`#fff09a`,`#ffffff`],height:26,aim:.12,seed:3}},em=[[0,1,1,1,[6,7,7,7]],[.025,1.3,1,1,[2,5,6,7]],[.058,1.05,.72,1,[2,4,5,6]],[.092,1.22,.3,1,[1,2,3,4]],[.125]];function tm(e,t,n,r,i,a){for(let[o,s,c]of[[1,0,r],[0,1,r*.45],[.7,.7,r*.16],[.7,-.7,r*.16]])for(let r of[-1,1])for(let l=1;l<=c;l++){let u=l/c,d=u<.7?1:i*(1.6-u);if(e.dot(t+r*o*l,n+r*s*l,u<.35?q:u<.7?a[6]:a[5],d),s===0&&u<.42)for(let o of[-1,1])e.dot(t+r*l,n+o,u<.2?a[6]:a[5],u<.3?1:i)}e.glowLine(t-r,n,t+r,n,6,a[6],.5*i),e.glowLine(t,n-r*.45,t,n+r*.45,4,a[6],.3*i)}function nm(e){let t=rd(e.palette,8),n=new Ju(e.seed),r=-e.height,i=e.aim,a=()=>0,o=new pd({rng:n,ground:a,sparks:[t[7],t[6],t[5],t[3]]}),s=new hd({ground:a}),c=new gd,l=Yp(n,14,i,{len:[11,15],w:[1.8,2.5],fwd:1.4,back:.6,jag:.5});[...l].sort((e,t)=>t.len-e.len).slice(0,2).forEach(e=>e.len*=1.3);let u=Array.from({length:7},(e,t)=>{let r=i+t/7*Hu;return{a:r,gap:n.range(.55,.85),dr:n.range(.08,.4)+.15*Math.max(0,Math.cos(r-i)),w:.7+.5*Math.max(0,Math.cos(r-i))}});c.add(0,r,84,t[5],.6,.5),c.add(0,r,30,q,.7,.1),c.add(0,-4,44,t[4],.3,.45);for(let e=0;e<36;e++){let e=n.chance(.22),t=(e?i+Math.PI:i)+n.range(-1,1)*(e?.6:.8),a=n.range(170,430)*(e?.6:1);o.spawn(J.SPARK,0,r,Math.cos(t)*a,Math.sin(t)*a-50,n.range(.15,.5),q,1,n.chance(.3)?n.range(0,.04):0)}for(let e=0;e<10;e++){let e=i+n.range(-1,1)*1.1-.35,a=n.range(110,280);s.add({kind:md.SHARD,x:0,y:r,vx:Math.cos(e)*a,vy:Math.sin(e)*a-40,g:.8,drag:.7,bounce:.35,life:n.range(.55,.85),a:n.range(0,Hu),va:n.range(-25,25),s:n.range(2,4.5),c:n.pick([t[7],t[6],t[6],t[5]])})}for(let e=0;e<12;e++){let e=i-Math.PI/2+n.range(-1.4,1.4),a=n.range(35,110);o.spawn(J.MOTE,0+Math.cos(e)*4,r+Math.sin(e)*4,Math.cos(e)*a,Math.sin(e)*a-15,n.range(.35,.7),n.pick([t[6],t[5],t[5]]),.6,n.range(0,.05))}for(let e=0;e<5;e++){let e=n.range(0,Hu),i=n.range(14,34);o.spawn(J.STAR,0+Math.cos(e)*i,r+Math.sin(e)*i*.8,0,-4,n.range(.22,.38),n.chance(.5)?t[6]:q,n.range(1.6,3),n.range(.08,.32))}let d=0;return{update(e){d+=e,o.update(e),s.update(e),c.update(e)},draw(e){let n=Uu((d-.03)/.37);if(d>=.03&&n<1){let i=10+30*qu.outCubic(n),a=Ku(.12,.6,n),o=Math.max(1,3.6*(1-n)**1.2),s=n<.12?7:n<.3?6:n<.5?5:n<.75?4:3;Zp(e,0,r,i,o,u,a,t[s],t[Math.max(2,s-2)],n<.6?1:(1-n)/.4,1,0),n<.6&&e.glowRing(0,r,i,6,t[5],.35*(1-n/.6)**2)}s.draw(e),o.draw(e);let i=(d-.04)/.28;i>0&&i<1&&(tm(e,0,r,64*(1-i)**1.3,1-i,t),e.glow(0,r,56,t[5],.4*(1-i)));for(let n=0;n<em.length-1;n++)if(d>=em[n][0]&&d<em[n+1][0]){let[,i,a,o,s]=em[n];Xp(e,0,r,l,i,a,s.map(e=>t[e]),o,2.6)}let a=Math.exp(-d/.05);a>.02&&(e.glow(0,r,44,t[5],.4*a),e.glow(0,r,12,q,.6*a)),c.draw(e)}}}var rm={collect:Hf,bloom:Jf,firework:ap,shatter:Cp,mana:Up,crit:Qp};function im(e,t=.17){return[.16,.26,.38,.5,.62,.75,.88,.99].map((n,r)=>Tc(wc(n,r>5?t*.5:t,e)))}var am=class{frame=null;color=null;light=null;live=[];w=0;h=0;resize(e){let t=Math.ceil(e.rtW/2),n=Math.ceil(e.rtH/2);if(t===this.w&&n===this.h)return;this.w=t,this.h=n,this.frame=Bd(t,n);let r=e=>{let r=new ni(new Uint8Array(e.buffer),t,n,E);return r.magFilter=a,r.minFilter=a,r.flipY=!1,r.needsUpdate=!0,r};this.color?.dispose(),this.light?.dispose(),this.color=r(this.frame.color),this.light=r(this.frame.light);let i=e.post.uniforms;i.tFx.value=this.color,i.tFxL.value=this.light,i.fxSize.value.set(t,n)}spawn(e,t,n,r,i={},a=!1){this.live.length>24&&this.live.shift(),this.live.push({fx:qd(rm[e],{...i}),x:t,y:n,z:r,screen:a})}step(e){for(let t of this.live)t.fx.update(e);this.live=this.live.filter(e=>!e.fx.done())}draw(e){if(this.frame){Vd(this.frame);for(let t of this.live){if(t.screen)t.fx.options.x=Math.round(this.w/2-160),t.fx.options.y=Math.round(this.h/2-90);else{let[n,r]=e.toRT(t.x,t.y,t.z);t.fx.options.x=Math.round(n/2),t.fx.options.y=Math.round((e.rtH-r)/2)}t.fx.draw(this.frame)}this.color.needsUpdate=!0,this.light.needsUpdate=!0}}},om=new URLSearchParams(location.search),sm=om.has(`capture`);Bl(om.has(`showy`));var cm=[],lm=document.getElementById(`game`),Z=new Rc(lm);for(let e of tl)Z.atlas.addPart(e,zc);Z.atlas.strips.white={name:`white`,cw:1,ch:1,n:1,uv:new Float32Array([0,0,1/2048,1/2048]),solid:[!0]},nu(Z);var um=gu(),dm=new zu(`./`);dm.setVolumes(um.settings.music,um.settings.sfx);var fm=new Ul(document.getElementById(`stick-zone`)),pm=()=>{fm.binds.look=[um.settings.lookKey],fm.binds.item=[um.settings.itemKey,`ShiftLeft`,`ShiftRight`]};pm();var mm=`title`,Q,hm,gm=null,_m=0,vm=0,ym=1,bm=-1,xm=0,Sm=um.settings.speed,Cm=-1,wm=document.createElement(`canvas`),Tm=[`grass25`,`stage2`,`stage3`,`stage4`,`mute100`,`win1`],$=new Iu(document.getElementById(`ui`),{start(e){km(e)},pick(e){fm.pick=e,dm.play(`ui_card`,{gain:.6})},again(){km(Q.run.daily)},title(){Om()},resume(){mm=`play`,$.clear()},pause(){Em()},settings(e){um.settings=e,_u(um),dm.setVolumes(e.music,e.sfx),Sm=e.speed,pm(),$.setKeys(e)},lookTouch(e){fm.touchLook=e,dm.unlock()},itemTouch(e){fm.touchItem=e}});$.setKeys(um.settings),fm.onAny=()=>dm.unlock(),fm.hitTest=(e,t,n)=>{if(mm!==`play`||Q.run.phase!==`play`)return 0;let r=0,i=n?52:34;for(let n of Q.st.critters){let[a,o]=Z.toScreen(n.x,n.y,6),s=Math.hypot(a-e,o-t);s<i&&(i=s,r=n.id)}return r},addEventListener(`pointerdown`,()=>dm.unlock(),{capture:!0}),addEventListener(`keydown`,e=>{(e.code===`Escape`||e.code===`KeyP`)&&(mm===`play`?Em():mm===`pause`&&(mm=`play`,$.clear())),mm===`over`&&(e.code===`KeyR`||e.code===`Enter`)&&performance.now()-xm>800&&km(Q.run.daily)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&mm===`play`&&Em()});function Em(){mm===`play`&&(mm=`pause`,$.settings(um))}function Dm(e,t,n){Q=xl({seed:e,daily:t,day:t||n?1:um.day,unlocked:n?Tm:um.unlocked,items:!n&&om.get(`items`)?om.get(`items`).split(`,`):[]}),hm=new Yl(e),hm.calm=Pm,bm=-1,jm()}function Om(){mm=`title`,gm=Pl(),Dm(Math.random()*1e9>>>0,!1,!0),$.setHud(!1),$.title(um),dm.musicFor(`music_title`)}function km(e){dm.unlock(),dm.play(`ui_click`,{gain:.6}),gm=om.has(`bot`)?Pl():null,mm=`play`,Dm(e?pc(`touch-grass-`+bu()):Math.random()*1e9>>>0,e,!1),$.clear(),$.setHud(!0),$.stageCard(0),$.resetCoach(um.seenHelp||sm)}var Am={plaza:`amb_city`,park:`amb_park`,pond:`amb_pond`,meadow:`amb_meadow`,feed:`amb_night`};function jm(){let e=Bc[Q.st.def.theme];Z.setPark(Q.st.park,e),Z.setSun(Q.st.def.sunTurn,Q.st.def.sun),ru(Z,Q.st.park),hm.reset(Q.st.park,Q.run.seed+Q.st.i),_m=Q.me.x,vm=Q.me.y-20,bm>=0&&mm===`play`&&$.stageCard(Q.st.i),bm=Q.st.i,dm.ambience(Am[Q.st.def.theme]),mm!==`title`&&dm.musicFor(Q.st.def.theme===`feed`?`music_boss`:`music_run`)}var Mm=new am,Nm={ping:27,dm:252,group:350,news:98,streak:52,invite:302,post:215},Pm=!1;function Fm(){Pm=matchMedia(`(pointer: coarse)`).matches||innerWidth<700,Z.calm=Pm,hm&&(hm.calm=Pm),$.calm=Pm,document.body.classList.toggle(`calm`,Pm),Z.resize(innerWidth,innerHeight,Math.min(devicePixelRatio||1,2)),Mm.resize(Z)}addEventListener(`resize`,Fm),Fm();function Im(e){let t=Q.run.phase;kl(Q,e);for(let e of Q.events)if(hm.onEvent(e,Q),sm&&cm.push({f:Q.f,e:e.e,k:e.kind,small:e.small,grass:e.grass,id:e.id,x:(e.x??Q.me.x)-Q.me.x}),e.e===`mute`&&!e.small&&!Pm&&Mm.spawn(`collect`,e.x,e.y,6,{palette:im(Nm[e.kind]),seed:e.x|0}),e.e===`patch`&&(Mm.spawn(`bloom`,e.x,e.y,2,{seed:e.y|0}),mm===`play`&&(Cm=Q.f+40)),e.e===`hit`&&Mm.spawn(`crit`,Q.me.x,Q.me.y,14,{palette:im(27,.2)}),e.e===`feedhit`&&Q.st.park.feed&&Mm.spawn(`mana`,Q.st.park.feed[0],Q.st.park.feed[1],34,{palette:im(215,.13)}),e.e===`clear`&&Mm.spawn(`firework`,Q.me.x,Q.me.y,30,{seed:Q.st.i+1}),e.e===`lose`&&Mm.spawn(`shatter`,0,0,0,{},!0),mm===`play`){if(dm.onEvent(e,Q),e.e===`ping`&&$.banner(e.kind,e.id*7+Q.run.seed),e.e===`hit`&&$.hitPhone(),e.e===`lookup`&&$.hideHint(),e.e===`swipe`&&!e.small){let[t,n]=Z.toScreen(e.x,e.y,10);$.float(t,n,`swiped`,`swipe`)}if(e.e===`mend`&&$.toast(`touching grass mends a crack`),e.e===`mute`&&e.streak>0){let[t,n]=Z.toScreen(e.x,e.y,10),r=nl[e.kind].minutes*Q.run.stats.minutesMul*(Q.run.stats.mutedSplit?3:1)*Cl(e.streak);$.float(t,n,`+`+Math.round(r)+(e.streak>=2?` <small>calm ×${Cl(e.streak).toFixed(1).replace(`.0`,``)}</small>`:``))}if(e.e===`patch`){let[t,n]=Z.toScreen(e.x,e.y,14);$.float(t,n,`+`+Math.round(10*Q.run.stats.minutesMul)+` min`,`big`)}e.e===`grace`&&$.toast(`deep breath`)}Q.events.length=0,um.settings.shake||(hm.shake=0),hm.step(G,Q),Mm.step(G),Q.st.i!==bm&&jm();let n=Q.me,r=14*n.moving,i=(Pm?1.24:1)*(mm===`title`?1:1.07-.13*n.look+.16*n.kneel);Q.f%30==0&&Z.setSun(Q.st.def.sunTurn+Q.st.t*.004,Q.st.def.sun),ym+=(i-ym)*.05;let a=mm===`title`&&innerWidth>innerHeight?-Z.viewArt.w*.2:0;_m+=(n.x+Math.cos(n.h)*r+a-_m)*.08,vm+=(n.y+Math.sin(n.h)*r-6-vm)*.08;let o=Z.viewArt,s=Q.st.park,c=(e,t,n,r)=>t*2>n+r*2?n/2:Math.max(t-r,Math.min(n-t+r,e));_m=c(_m,o.w/2,s.w,Pm?o.w*.42:26),vm=c(vm,o.h/2,s.h+10,Pm?o.h*.42:26),mm===`title`?(Q.run.phase===`draft`&&kl(Q,{...vl,pick:0}),(Q.run.phase===`lost`||Q.run.phase===`won`)&&Q.run.phaseT>3&&Dm(Math.random()*1e9>>>0,!1,!0)):(Lm(),Q.run.phase===`draft`&&t!==`draft`&&$.draft(Q),Q.run.phase!==`draft`&&$.mode===`draft`&&$.clear(),(Q.run.phase===`lost`||Q.run.phase===`won`)&&mm===`play`&&Q.run.phaseT>1.2&&Rm())}function Lm(){if(Q.run.phase!==`play`||Q.st.t<2.8)return;let e=Q.me,t=`<b>`+um.settings.lookKey.replace(`Key`,``).replace(`Space`,`space`).toLowerCase()+`</b>`;Q.st.i===0&&Q.st.t<4&&$.coach(`look`,`the green glow is grass. walk to it, and hold ${t} to look up from your phone.`,`the green glow is grass. drag anywhere to walk, hold <b>look up</b> to look up from your phone.`),Q.st.critters.find(t=>Math.hypot(t.x-e.x,t.y-e.y)<70&&t.born>.5)&&$.coach(`face`,`a notification. <b>click it</b> to swipe it away, or hold ${t}: look at it long enough and it turns into something nicer.`,`a notification. <b>tap it</b> to swipe it away, or hold <b>look up</b> near it and it turns into something nicer.`),Q.st.touched===0&&Q.st.park.patches.some(t=>Math.hypot(t.x-e.x,t.y-e.y)<t.r)&&$.coach(`kneel`,`stand still on the grass to kneel and touch it.`,`let go of the stick on the grass to kneel and touch it.`),e.streak>=2&&$.coach(`calm`,`two in one look: a calm streak. each one in a row is worth more.`,`two in one look: a calm streak. each one in a row is worth more.`),e.fomo>.6&&$.coach(`fomo`,`careful: look up too long and the fomo pulls your head back down.`,`careful: look up too long and the fomo pulls your head back down.`),Q.st.touched>=1&&$.coach(`grow`,`grass grows wherever you look up. notifications slow down on it.`,`grass grows wherever you look up. notifications slow down on it.`),Q.run.touchedTotal>=2&&!um.seenHelp&&(um.seenHelp=!0,_u(um))}function Rm(){mm=`over`,xm=performance.now(),$.setHud(!1);let e=Q.run,t=um.best,n=vu(um,{minutes:e.minutes,touched:e.touchedTotal,muted:e.muted,stage:Q.st.i,won:e.phase===`won`,daily:e.daily,date:bu()});$.result(Q,um,n,!e.daily&&Math.round(e.minutes)>t&&um.runs>1),dm.musicFor(`music_title`)}function zm(){if(!Q.run.stats.watch)return[];let e=[],t=innerWidth,n=innerHeight;for(let r of Q.st.critters){let[i,a]=Z.toScreen(r.x,r.y,4);if(i>0&&a>0&&i<t&&a<n)continue;let o=Math.max(26,Math.min(t-26,i)),s=Math.max(26,Math.min(n-26,a));if(e.push([o,s,Math.atan2(a-n/2,i-t/2)]),e.length>=8)break}return e}function Bm(e,t){let n=Q.me,r=hm.shake*2.2;Z.aim(_m+(Math.random()-.5)*r,vm+(Math.random()-.5)*r,ym),Q.f%3==0&&Z.ground?.syncGrass(),fu(Z,Q,hm,e,Pm),Mm.draw(Z),Z.mats.cut.uniforms.cut.value.set(n.x,n.y,mm===`title`?0:26);let[i,a]=Z.toRT(n.x,n.y,18),o=Z.post.uniforms;o.player.value.set(i,a);{let e=Z.rtH>Z.rtW?Math.min(.3*Z.rtH,Z.rtW*.38/.5):Math.min(.36*Z.rtH,Z.rtW*.42/.5),t=e*.5;o.phone.value.set(t,e,t*.3),o.phoneC.value.set(i,a+e*.12),$.phoneFrame(mm===`play`?1-Math.min(1,n.look*2.2):0,i/Z.rtW*innerWidth,(1-(a+e*.12)/Z.rtH)*innerHeight,t/Z.rtW*innerWidth,e/Z.rtH*innerHeight)}o.look.value=mm===`title`?Math.max(n.look,.15):n.look,o.fomo.value=n.fomo,o.hurt.value=hm.hurt,o.white.value=hm.white;let s=o.beacons.value,c=0;for(let e of Q.st.park.patches){if(c>=8)break;if(e.done)continue;let[t,n]=Z.toRT(e.x,e.y,2);s[c++].set(t,n,1)}for(;c<8;c++)s[c].set(0,0,0);if(o.dead.value=Q.run.phase===`lost`?Math.min(1,Q.run.phaseT)*.6:0,o.meeting.value=n.meeting,Z.render(e),Cm>0&&Q.f>=Cm){Cm=-1;let e=Math.round(960*lm.height/lm.width);wm.width=960,wm.height=e,wm.getContext(`2d`).drawImage(lm,0,0,960,e),window.__snap=wm}mm!==`title`&&$.frame(Q,t,Z.toScreen(n.x,n.y,34),zm());let l=fm.stick;$.stick(l.id!==-1&&mm===`play`,l.x0,l.y0,l.dx,l.dy),dm.mix(n.look,mm===`play`)}var Vm=0,Hm=performance.now();function Um(e){let t=Math.min(.1,(e-Hm)/1e3);if(Hm=e,mm!==`pause`)for(Vm+=t*(mm===`play`?Sm:1);Vm>=G;){let e=mm===`title`?Ll(Q,gm,.8):mm===`over`?vl:gm?Ll(Q,gm):fm.read();if(mm===`play`&&!gm){let[t,n]=Z.toScreen(Q.me.x,Q.me.y,18);e={...e,aim:fm.aimFrom(t,n)}}Im(mm===`title`?{...e,look:e.look&&Q.me.fomo<.5}:e),Vm-=G}Bm(e/1e3,t),requestAnimationFrame(Um)}async function Wm(){let e=await Vu(Z.atlas,`./`);window.__meshStrips=e,om.has(`play`)?km(!1):Om();let t=Number(om.get(`stage`)||0);if(t&&mm===`play`){for(let e=0;e<t;e++){Q.st.touched=Q.st.def.need,kl(Q,vl);for(let e=0;e<600&&!(Q.run.phase===`draft`&&Q.run.phaseT>.5);e++)kl(Q,vl);kl(Q,{...vl,pick:0})}Q.events.length=0,$.clear(),jm()}sm?Bm(0,0):requestAnimationFrame(Um)}Wm(),window.__tg={get s(){return Q},get fx(){return hm},view:Z,ui:$,sound:dm,meta:um,STAGES:rl,evlog:cm,get look(){return Q.me.look},advance(e,t=vl){for(let n=0;n<e*60;n++)Im(gm?Ll(Q,gm):t);Bm(performance.now()/1e3,e)},get mode(){return mm}};