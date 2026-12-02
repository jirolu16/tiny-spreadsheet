import*as f from"node:fs";
let S,VL,C=h=>[h.charCodeAt(0)-64,+h.slice(1)];
const e=process.env,I=e.MAKEFUN_INPUT_DIR??"/input",O=e.MAKEFUN_OUTPUT_DIR??"/output",
R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|([<>=]{1,2}|[-+*/^&%(),]))/y,
N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
isE=v=>v?.e,fin=x=>isFinite(x)?x:UE,
VE={e:"#VALUE!"},DE={e:"#DIV/0!"},RE={e:"#REF!"},NE={e:"#NAME?"},AE={e:"#N/A"},UE={e:"#NUM!"},CE={e:"#CIRC!"},
T=new Date(0),ds=(y,m,d)=>T.setUTCFullYear(y,m,d)/864e5+25569,cd=n=>{T.setTime((n-25569)*864e5);return[T.getUTCFullYear(),T.getUTCMonth()+1,T.getUTCDate()]},
tn=v=>v===+v?v:v===null?0:isE(v)?v:v===!!v?v?1:0:(S=N.exec(v))?+S[1]/(S[2]?100:1):VE,
tt=v=>v?.slice?v:v===null?"":isE(v)?v:v===!!v?v?"TRUE":"FALSE":""+(+v.toPrecision(15)),
tb=v=>v===!!v?v:isE(v)?v:v===null?false:v===+v?v!=0:(S=v.toUpperCase())=="TRUE"||S=="FALSE"?S=="TRUE":VE,
rk=v=>v===+v?0:v?.slice?1:2,
nz=(v,o)=>v===null?o===+o?0:o?.slice?"":false:v,
od=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);return x-y||(x==1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):a<b?-1:a>b?1:0)},
wn=a=>{const v=tn(a());return isE(v)?v:Math.trunc(v)},
bn=(o,a,b)=>{if(o=="&"){const s=tt(a),t=tt(b);return isE(s)?s:isE(t)?t:s+t}
if("=<>".includes(o[0])){if(isE(a))return a;if(isE(b))return b;const d=od(a,b);return o=="="?d==0:o=="<>"?d!=0:(o[0]=="<"?d<0:d>0)||o[1]=="="&&d==0}
const x=tn(a),y=tn(b);if(isE(x))return x;if(isE(y))return y;
if(o=="/")return y==0?DE:fin(x/y);
if(o=="^"){if(x==0&&y==0)return UE;if(x==0&&y<0)return DE;const p=Math.pow(x,y);return p!=p?UE:fin(p)}
return fin(o=="+"?x+y:o=="-"?x-y:x*y)},
cls=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(VL(c,r));return o},
lk=(v,l,t)=>{let f=-1;const y=rk(v);for(const k in l){const x=l[k];if(x==null||isE(x)||rk(x)!=y)continue;const o=od(x,v);if(t==0){if(o==0)return+k}else if(t==1?o<=0:o>=0)f=+k;else break}return f},
nms=as=>{const o=[];for(const a of as){const q=a.q;if(q){for(const v of cls(q)){if(isE(v))return v;if(v===+v)o.push(v)}}else{const x=tn(a());if(isE(x))return x;o.push(x)}}return o},
sd=(as,l)=>{const t=tt(as[0]());if(isE(t))return t;const n=as[1]?wn(as[1]):1;if(isE(n))return n;if(n<0)return VE;return l?t.slice(0,n):t.slice(t.length-n)},
pt=(as,k)=>{let n=tn(as[0]());return isE(n)?n:(n=Math.floor(n))<61||n>2958465?UE:cd(n)[k]},
ag=(as,g)=>{const x=nms(as);return isE(x)?x:g(x)},
g3=(as,f)=>{const v=as[0](),q=as[1].q;return isE(v)?v:v===null?AE:!q?VE:f(v,q)},
M={SUM:[as=>ag(as,x=>fin(x.reduce((a,b)=>a+b,0)))],
AVERAGE:[as=>ag(as,x=>x.length?fin(x.reduce((a,b)=>a+b,0)/x.length):DE)],
MIN:[as=>ag(as,x=>x.length?Math.min(...x):0)],
MAX:[as=>ag(as,x=>x.length?Math.max(...x):0)],
COUNT:[as=>{let n=0;for(const a of as){const q=a.q;for(const v of q?cls(q):[a()]){if(v===+v)n++;else if(!q&&(v===!!v||v?.slice&&!isE(tn(v))))n++}}return n}],
IF:[as=>{const c=tb(as[0]());return isE(c)?c:c?as[1]():as[2]?as[2]():false},2,3],
VLOOKUP:[as=>g3(as,(v,q)=>{const c=wn(as[2]),p=tb(as[3]?as[3]():true);if(isE(c))return c;if(isE(p))return p;const k=c<1?VE:c>q[2]-q[0]+1?RE:lk(v,cls([q[0],q[1],q[0],q[3]]),p?1:0);if(isE(k))return k;return k<0?AE:VL(q[0]+c-1,q[1]+k)}),3,4],
INDEX:[as=>{const q=as[0].q;if(!q)return VE;let r=wn(as[1]);if(isE(r))return r;let c=1;if(as[2]){c=wn(as[2]);if(isE(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}return r<1||c<1?VE:r>q[3]-q[1]+1||c>q[2]-q[0]+1?RE:VL(q[0]+c-1,q[1]+r-1)},2,3],
MATCH:[as=>g3(as,(v,q)=>{let t=1;if(as[2]){t=wn(as[2]);if(isE(t))return t;t=Math.sign(t)}if(q[1]-q[3]&&q[0]-q[2])return AE;const k=lk(v,cls(q),t);return k<0?AE:k+1}),2,3],
CONCAT:[as=>{let s="";for(const a of as){const q=a.q;for(const v of q?cls(q):[a()]){const t=tt(v);if(isE(t))return t;s+=t}}return s}],
LEFT:[as=>sd(as,1),1,2],
RIGHT:[as=>sd(as,0),1,2],
LEN:[as=>{const t=tt(as[0]());return t?.length??t},1,1],
DATE:[as=>{const p=as.map(wn);for(const x of p)if(isE(x))return x;if(p[0]<1900||p[0]>9999)return UE;const mo=p[0]*12+p[1]-1,y=Math.floor(mo/12),s=ds(y,mo-y*12,1)+p[2]-1;return s<61||s>2958465?UE:s},3,3],
YEAR:[as=>pt(as,0),1,1],
MONTH:[as=>pt(as,1),1,1],
DAY:[as=>pt(as,2),1,1]},
fm=v=>isE(v)?v.e:v===!!v?v?"TRUE":"FALSE":v?.slice?JSON.stringify(v):v??"0";
function ps(s){const t=[];for(R.lastIndex=0;R.lastIndex<s.length;){const m=R.exec(s);if(!m)break;t.push(m)}
let i=0;const d=[];
const q=v=>t[i]?.[5]==v;
const B=(n,o)=>()=>{let a=n();while(t[i]?.[5]&&o.includes(t[i][5])){const e=t[i++][5],l=a,r=n();a=()=>bn(e,l(),r())}return a};
const J=s=>{const p=s.split(":"),a=C(p[0]),b=p[1]?C(p[1]):a;return[a[0]<b[0]?a[0]:b[0],a[1]<b[1]?a[1]:b[1],a[0]>b[0]?a[0]:b[0],a[1]>b[1]?a[1]:b[1]]};
const A=()=>{const z=t[i++];if(z[1]??z[2])return()=>z[1]!=null?+z[1]:z[2].slice(1,-1).replaceAll('""','"');
if(z[3]!==void 0){const n=J(z[3].replaceAll("$","")),g=z[3].includes(":")?()=>VE:()=>VL(n[0],n[1]);g.q=n;d.push(n);return g}
if(z[4]!==void 0){const w=z[4].toUpperCase();if(q("(")){i++;const g=[];while(!q(")")){g.push(K());if(!q(","))break;i++}if(!q(")"))throw 0;i++;return()=>{const F=Object.hasOwn(M,w)?M[w]:0;return!F?NE:F[1]!==void 0&&(g.length<F[1]||g.length>F[2])?VE:F[0](g)}}return()=>w=="TRUE"?true:w=="FALSE"?false:NE}
if(z[5]=="("){const e=K();if(!q(")"))throw 0;i++;return e}throw 0};
const U=()=>{if(q("-")||q("+")){const o=t[i++][5],a=U();return o=="-"?()=>{const v=tn(a());return isE(v)?v:-v+0}:()=>a()}return A()};
const V=()=>{let a=U();while(q("%")){i++;const l=a;a=()=>{const v=tn(l());return isE(v)?v:v/100}}return a};
const K=B(B(B(B(B(V,"^"),"*/"),"+-"),"&"),"=<><><=>=");
const e=K();if(t[i])throw 0;e.d=d;return e}
function run(u){
const m=new Map();
for(const ln of u.split("\n")){if(!ln)continue;const[a,b]=ln.split("\t"),[c,r]=C(a);m.set(r*32+c,{c,r,f:b[0]=="=",s:b,t:a})}
const Q=[],D=new Map();
for(const[,x]of m){if(x.f){x.a=ps(x.s.slice(1));Q.push(x)}else x.v=x.s[0]=="'"?x.s.slice(1):x.s=="TRUE"?true:x.s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(x.s)?+x.s:x.s}
for(const x of Q){const o=new Set();for(const n of x.a.d)for(const g of Q)if(g.c>=n[0]&&g.c<=n[2]&&g.r>=n[1]&&g.r<=n[3])o.add(g);D.set(x,o)}
const H=new Set();
for(const f of Q){const s=new Set(),w=[f];while(w[0]){const g=w.pop();if(s.has(g)){if(g===f)H.add(f);continue}s.add(g);w.push(...D.get(g))}}
const vl=(c,r)=>{const x=m.get(r*32+c);if(!x||!x.f)return x?x.v:null;if(H.has(x))return CE;x.v??=x.a()??0;return x.v};
VL=vl;
return Q.map(x=>x.t+"\t"+fm(vl(x.c,x.r))).join("\n")+(Q.length?"\n":"");}
for(const id of f.readdirSync(I)){f.mkdirSync(O+"/"+id,{recursive:!0});f.writeFileSync(O+"/"+id+"/values.txt",run(f.readFileSync(I+"/"+id+"/workbook.txt","utf8")))}
