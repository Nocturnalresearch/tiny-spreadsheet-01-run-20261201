import*as fs from"node:fs";
const E=process.env,IN=E.MAKEFUN_INPUT_DIR||"/input",OU=E.MAKEFUN_OUTPUT_DIR||"/output",AN=-2209161600000,fi=isFinite;
const[A,B,G,R,U,W,Y]="#VALUE! #DIV/0! #NUM! #REF! #N/A #NAME? #CIRC!".split(" ").map(c=>({e:c})),th=v=>{throw v};
const ie=v=>!!v&&typeof v=="object"&&"e"in v,ir=v=>Array.isArray(v),ty=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const RX=/"(?:[^"]|"")*"|\$?[a-z]+\$?\d*|\d+(?:\.\d+)?|<=|>=|<>|[=<>+&\-*/^%(),:]/gi,NM=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;
let T=[],P=0,F=new Map,V=new Map,M=new Map;
const tn=v=>{
if(v===null)return 0;
if(typeof v=="number"||typeof v=="boolean")return+v;
if(ie(v))th(v);
if(typeof v=="string"){
const t=v.trim(),s=t.replace(/%$/,""),p=s!=t;
if(NM.test(s))return p?+s/100:+s;
}
th(A);};
const tt=v=>v===null?"":typeof v=="string"?v:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="number"?""+ +v.toPrecision(15):th(ie(v)?v:A);
const tb=v=>typeof v=="boolean"?v:typeof v=="number"?v!==0:v===null?false:typeof v=="string"?v.toLowerCase()=="true"?true:v.toLowerCase()=="false"?false:th(A):th(ie(v)?v:A);
const od=(a,b)=>{
if(typeof a=="string")a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:a>b?1:0;};
const cm=(a,b,o)=>{
if(ie(a))th(a);
if(ie(b))th(b);
if(ir(a)||ir(b))th(A);
if(a===null)a=ty(b)?ty(b)==1?"":false:0;
if(b===null)b=ty(a)?ty(a)==1?"":false:0;
const c=ty(a)-ty(b)||od(a,b);
return o=="="?c==0:o=="<>"?c!=0:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0;};
const lk=(v,cs,t)=>{
const q=ty(v);
let b=-1;
for(let i=0;i<cs.length;i++){
const c=cs[i];
if(c===null||ie(c)||ty(c)!=q)continue;
const o=od(c,v);
if(t==0){if(o==0)return i;}
else{if(t==1?o>0:o<0)break;b=i;}
}
return b;};
const rp=k=>[k.charCodeAt(0)-65,+k.slice(1)],key=(c,r)=>String.fromCharCode(65+c)+r;
const cv=k=>{
if(!F.has(k))return V.get(k)??null;
if(M.has(k))return M.get(k);
let v;
try{v=ev(F.get(k));}catch(x){v=x;}
if(ir(v))v=A;
M.set(k,v);
return v;};
const rt=n=>{
const[a,b]=rp(n[1]),[c,d]=rp(n[2]||n[1]);
return[b<d?b:d,a<c?a:c,b>d?b:d,a>c?a:c];};
const co=n=>{
const[r0,c0,r1,c1]=rt(n),o=[];
for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)o.push(cv(key(c,r)));
return o;};
const isRef=x=>Array.isArray(x)&&"rg".includes(x[0]);
const nu=x=>{
if(isRef(x)){
const o=[];
for(const c of co(x)){if(ie(c))th(c);if(typeof c=="number")o.push(c);}
return o;}
const v=ev(x);
if(ir(v))th(A);
return[tn(v)];};
const ia=x=>Math.trunc(tn(ev(x)));
const cl=x=>x.replace(/\$/g,"").toUpperCase();
const pk=()=>T[P],nx=()=>T[P++];
const BP={"=":1,"<":1,">":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5,"%":6};
const pX=(m=0)=>{
const t=pk();
let l="+-".includes(t)?(nx(),["u"+t,pX(7)]):pR();
for(;;){
const o=pk(),p=o&&BP[o[0]];
if(p==null||p<m)return l;
nx();
l=o=="%"?["%",l]:[o,l,pX(p+1)];
}};
const pR=()=>{
const t=nx();
if(t=="("){const x=pX();nx();return x;}
if(t[0]=='"')return["s",t.slice(1,-1).replace(/""/g,'"')];
if(/^\d/.test(t))return["n",+t];
const u=cl(t);
if(/^[A-Z]\d+$/.test(u))return pk()==":"?(nx(),["g",u,cl(nx())]):["r",u];
if("TRUE FALSE".includes(u))return["b",u=="TRUE"];
if(pk()=="("){nx();const a=[];while(pk()!=")"){a.push(pX());if(pk()==",")nx();}nx();return["c",u,...a];}
return["e"];};
const ev=n=>{
const t=n[0];
if("nsb".includes(t))return n[1];
if(t=="e")th(W);
if(t=="r")return cv(n[1]);
if(t=="g")return co(n);
if(t=="%"||t=="u-"){const v=tn(ev(n[1]));return t=="%"?v/100:-v||0;}
if(t=="u+"){const v=ev(n[1]);if(ie(v)||ir(v))th(ie(v)?v:A);return v;}
if(t=="c")return ca(n[1],n.slice(2));
if(t=="&")return tt(ev(n[1]))+tt(ev(n[2]));
if("=<>".includes(t[0]))return cm(ev(n[1]),ev(n[2]),t);
const a=tn(ev(n[1])),b=tn(ev(n[2]));
if(t=="/"&&b==0)th(B);
if(t=="^"){
if(a==0&&b<=0)th(b==0?G:B);
const r=a**b;
if(r!=r||!fi(r))th(G);
return r;}
const r=t=="+"?a+b:t=="-"?a-b:t=="*"?a*b:a/b;
if(!fi(r))th(G);
return r;};
const vv=a=>{
const v=ev(a[0]);
if(ie(v)||ir(v))th(ie(v)?v:A);
if(v===null)th(U);
return v;};
const ca=(f,a)=>{
const n=a.length;
if(f=="SUM"||f=="AVERAGE"||f=="MIN"||f=="MAX"){
if(!n)th(A);
let s=0,m=0,mn=Infinity,mx=-Infinity;
for(const x of a){
const r=nu(x);
for(const v of r){s+=v;m++;if(v<mn)mn=v;if(v>mx)mx=v;}
if(!fi(s))th(G);}
if(f=="SUM")return s;
if(f=="AVERAGE")return m?s/m:th(B);
return f=="MIN"?m?mn:0:m?mx:0;}
if(f=="COUNT"){
if(!n)th(A);
let m=0;
for(const x of a){
if(isRef(x)){for(const c of co(x))if(typeof c=="number")m++;}
else{try{const v=ev(x);if(typeof v=="number"||typeof v=="boolean")m++;else if(typeof v=="string"){tn(v);m++;}}catch{}}}
return m;}
if(f=="IF"){
if(n<2||n>3)th(A);
const c=tb(ev(a[0]));
return c?ev(a[1]):n==3?ev(a[2]):false;}
if(f=="VLOOKUP"){
if(n<3||n>4)th(A);
const v=vv(a);
if(!isRef(a[1]))th(A);
const c=ia(a[2]);
let ap=true;
if(n==4)ap=tb(ev(a[3]));
const[r0,c0,r1,c1]=rt(a[1]);
if(c<1)th(A);
if(c>c1-c0+1)th(R);
const i=lk(v,co(["g",key(c0,r0),key(c0,r1)]),ap?1:0);
if(i<0)th(U);
return cv(key(c0+c-1,r0+i));}
if(f=="INDEX"){
if(n<2||n>3)th(A);
if(!isRef(a[0]))th(A);
const[r0,c0,r1,c1]=rt(a[0]),h=r1-r0+1,w=c1-c0+1;
const x=ia(a[1]);
let r=x,c=1;
if(n==3)c=ia(a[2]);
else if(h==1&&w>1){r=1;c=x;}
if(r<1||c<1)th(A);
if(r>h||c>w)th(R);
return cv(key(c0+c-1,r0+r-1));}
if(f=="MATCH"){
if(n<2||n>3)th(A);
const v=vv(a);
if(!isRef(a[1]))th(A);
let t=1;
if(n==3)t=Math.sign(ia(a[2]));
const[r0,c0,r1,c1]=rt(a[1]);
if(r1-r0>0&&c1-c0>0)th(U);
const i=lk(v,co(a[1]),t);
if(i<0)th(U);
return i+1;}
if(f=="CONCAT"){
if(!n)th(A);
let s="";
for(const x of a){
const cs=isRef(x)?co(x):[ev(x)];
for(const c of cs){if(ir(c))th(A);s+=tt(c);}}
return s;}
if(f=="LEFT"||f=="RIGHT"){
if(!n||n>2)th(A);
const t=tt(ev(a[0]));
let m=1;
if(n==2)m=ia(a[1]);
if(m<0)th(A);
return f=="LEFT"?t.slice(0,m):m>=t.length?t:t.slice(t.length-m);}
if(f=="LEN"){
if(n!=1)th(A);
return tt(ev(a[0])).length;}
if(f=="DATE"){
if(n!=3)th(A);
const y=ia(a[0]),m=ia(a[1]),d=ia(a[2]);
if(y<1900||y>9999)th(G);
const s=Math.round((Date.UTC(y,m-1,1)+(d-1)*864e5-AN)/864e5);
if(!fi(s)||s<61||s>2958465)th(G);
return s;}
if(f=="YEAR"||f=="MONTH"||f=="DAY"){
if(n!=1)th(A);
const s=Math.floor(tn(ev(a[0])));
if(s<61||s>2958465)th(G);
const d=new Date(AN+s*864e5);
return f=="YEAR"?d.getUTCFullYear():f=="MONTH"?d.getUTCMonth()+1:d.getUTCDate();}
th(W);};
const nb=k=>{
const s=new Set,w=n=>{
if(!Array.isArray(n))return;
if(n[0]=="r"){if(F.has(n[1]))s.add(n[1]);}
else if(n[0]=="g"){
const[r0,c0,r1,c1]=rt(n);
for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const j=key(c,r);if(F.has(j))s.add(j);}}
else{for(const x of n.slice(1))w(x);}};
w(F.get(k));
return[...s];};
const cyc=()=>{
for(const k of F.keys()){
const seen=new Set(),st=[...nb(k)];
while(st.length){
const n=st.pop();
if(n==k){M.set(k,Y);break;}
if(seen.has(n))continue;
seen.add(n);
for(const m of nb(n))st.push(m);}}};
const fm=v=>ie(v)?v.e:v===null?"0":typeof v=="number"?""+v:typeof v=="string"?JSON.stringify(v):v?"TRUE":"FALSE";
const run=()=>{
for(const id of fs.readdirSync(IN)){
let st;
try{st=fs.readFileSync(IN+"/"+id+"/workbook.txt","utf8");}catch{continue;}
F=new Map;V=new Map;M=new Map;
const order=[];
for(const ln of st.split("\n")){
if(!ln)continue;
const[k,c]=ln.split("\t");
if(c[0]=="="){T=c.slice(1).match(RX)||[];P=0;F.set(k,pX());order.push(k);}
else V.set(k,c[0]=="'"?c.slice(1):c=="TRUE"||c=="FALSE"?c=="TRUE":/^-?\d+(\.\d+)?$/.test(c)?+c:c);}
cyc();
let o="";
for(const k of order)o+=k+"\t"+fm(cv(k))+"\n";
fs.mkdirSync(OU+"/"+id,{recursive:true});
fs.writeFileSync(OU+"/"+id+"/values.txt",o);}};
run();
