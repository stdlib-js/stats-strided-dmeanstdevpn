"use strict";var q=function(a,r){return function(){try{return r||a((r={exports:{}}).exports,r),r.exports}catch(n){throw (r=0, n)}};};var u=q(function(D,m){
var l=require('@stdlib/stats-strided-dmeanvarpn/dist').ndarray,R=require('@stdlib/math-base-special-sqrt/dist');function _(a,r,n,i,v,e,t,s){var d=s+t;return l(a,r,n,i,v,e,s,e,d),e[d]=R(e[d]),e}m.exports=_
});var c=q(function(F,o){
var E=require('@stdlib/strided-base-stride2offset/dist'),b=u();function g(a,r,n,i,v,e){var t=E(a,i),s=e>=0?0:-e;return b(a,r,n,i,t,v,e,s),v}o.exports=g
});var f=q(function(G,x){
var h=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),y=c(),k=u();h(y,"ndarray",k);x.exports=y
});var w=require("path").join,z=require('@stdlib/utils-try-require/dist'),A=require('@stdlib/assert-is-error/dist'),B=f(),p,j=z(w(__dirname,"./native.js"));A(j)?p=B:p=j;module.exports=p;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
