import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const E=c=>({e:c}),Q=v=>v&&typeof v=='object',F=Math.floor;
const EP=-25569,h=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){let t=[],m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
const o=v=>t[i]?.[5]==v,b=(n,a)=>()=>{let x=n();while(t[i]&&a.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x},p=()=>{const e=t[i++];
if(e[1])return['l',+e[1]];if(e[2])return['l',e[2].slice(1,-1).replaceAll('""','"')];
if(e[3]){const[q,w=q]=e[3].replaceAll('$','').split(':'),A=h(q),B=h(w);return['g',[Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])],q==w]}
if(e[4]){const w=e[4].toUpperCase();if(!o('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];const a=[];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}
const x=C();i++;return x},u=()=>o('-')||o('+')?['n',t[i++][5],u()]:p(),c=()=>{let a=u();for(;o('%');i++)a=['p',0,a];return a},C=b(b(b(b(b(c,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return C()}
function wb(t){const m=new Map(),o=[];for(const l of t.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),[c,r]=h(f),x={c,r};
if(s[0]=='='){x.a=P(s.slice(1));o.push(f)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;m.set(r*32+c,x)}
const s=[...m.values()].filter(x=>x.a),d=new Map(),y=new Set(),w=(n,a)=>{if(!Array.isArray(n))return;if(n[0]=='g'){a.push(n[1]);return}for(const e of n)w(e,a)};
for(const f of s){const q=[],k=f.r*32+f.c;w(f.a,q);const a=new Set();for(const r of q)for(const g of s)if(g.c>=r[0]&&g.c<=r[2]&&g.r>=r[1]&&g.r<=r[3])a.add(g.r*32+g.c);d.set(k,[...a])}
for(const k of d.keys()){const e=new Set([k]),a=[...d.get(k)];while(a.length){const n=a.pop();if(n==k){y.add(k);break}if(!e.has(n)){e.add(n);a.push(...d.get(n))}}}
const g=(c,r)=>{const k=r*32+c,x=m.get(k);if(!x)return null;if(!x.a)return x.v;if(y.has(k))return E('#CIRC!');if(x.v===undefined){const v=V(x.a);x.v=v===null?0:v}return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const G=v=>{if(typeof v!='string')return v===null?0:Q(v)?v:typeof v=='number'?v:+v;const n=NT.exec(v);return n?+n[1]/(n[2]?100:1):V0};
const X=v=>{if(typeof v=='string')return v;if(v===null)return'';if(Q(v))return v;return typeof v=='boolean'?(v?'TRUE':'FALSE'):`${+v.toPrecision(15)}`};
const B=v=>{if(typeof v!='string')return typeof v=='boolean'?v:Q(v)?v:v===null?false:v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??V0};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,j=v=>typeof v=='number'?0:typeof v=='string'?'':false,z=(a,b)=>{a=a??j(b);b=b??j(a);const x=rk(a),n=rk(b);if(x!=n)return x<n?-1:1;if(x==1){const l=a.toLowerCase(),u=b.toLowerCase();return l<u?-1:l>u?1:0}return a<b?-1:a>b?1:0};
const st=(a,b)=>a!=null&&b!=null&&!Q(a)&&!Q(b)&&rk(a)==rk(b);
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=R(n);if(q){for(const v of al(q)){if(Q(v))return v;typeof v=='number'&&o.push(v)}}else{const v=G(V(n));if(Q(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x,v))continue;const o=z(x,v);if(!t){if(!o)return k;continue}if(t>0?o<=0:o>=0)f=k;else break}return f};
const W=v=>Q(v)?v:Math.trunc(v),H=x=>Number.isFinite(x)?x:U0,R=a=>a[0]=='g'?a[1]:null,N=a=>W(G(V(a))),V0=E('#VALUE!'),A0=E('#N/A'),U0=E('#NUM!'),D0=E('#DIV/0!');
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11,LEFT:12,RIGHT:12};
const S=(a,f)=>{const x=nm(a);return Array.isArray(x)?f(x):x};
const A={SUM:a=>S(a,x=>H(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>S(a,x=>x.length?H(x.reduce((s,v)=>s+v,0)/x.length):D0),MIN:a=>S(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),MAX:a=>S(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),COUNT:a=>{let n=0;for(const q of a){const r=R(q);if(r)for(const v of al(r))typeof v=='number'&&n++;else{const v=V(q);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!Q(G(v))?1:0}}return n},IF:a=>{const c=B(V(a[0]));if(Q(c))return c;return c?V(a[1]):a.length==3?V(a[2]):false},VLOOKUP:a=>{const v=V(a[0]);if(Q(v))return v;if(v===null)return A0;const q=R(a[1]);if(!q)return V0;const c=N(a[2]);if(Q(c))return c;const p=a.length==4?B(V(a[3])):true;if(Q(p))return p;if(c<1)return V0;if(c>q[2]-q[0]+1)return E('#REF!');const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A0:g(q[0]+c-1,q[1]+k)},INDEX:a=>{const q=R(a[0]);if(!q)return V0;let r=N(a[1]);if(Q(r))return r;let c=1;if(a.length==3){c=N(a[2]);if(Q(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V0;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return g(q[0]+c-1,q[1]+r-1)},MATCH:a=>{const v=V(a[0]);if(Q(v))return v;if(v===null)return A0;const q=R(a[1]);if(!q)return V0;let t=1;if(a.length==3){t=N(a[2]);if(Q(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A0;const k=lk(v,al(q),t);return k<0?A0:k+1},CONCAT:a=>{let s='';for(const n of a){const q=R(n);for(const v of q?al(q):[V(n)]){const t=X(v);if(Q(t))return t;s+=t}}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{const t=X(V(a[0]));return Q(t)?t:t.length},DATE:a=>{const p=a.map(N);for(const x of p)if(Q(x))return x;if(p[0]<1900||p[0]>9999)return U0;const o=p[0]*12+p[1]-1,u=F(o/12),s=new Date(0).setUTCFullYear(u,o-u*12,1)/864e5+p[2]-1-EP;return!Number.isFinite(s)||s<61||s>2958465?U0:s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){const t=X(V(a[0]));if(Q(t))return t;const n=a.length==2?N(a[1]):1;if(Q(n))return n;if(n<0)return V0;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){let n=G(V(a[0]));if(Q(n))return n;n=F(n);if(n<61||n>2958465)return U0;const t=new Date((n+EP)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
function V(n){const k=n[0];if(k=='l')return n[1];if(k=='g')return n[2]?g(n[1][0],n[1][1]):V0;if(k=='m')return E('#NAME?');
if(k=='n'){const v=V(n[2]);if(n[1]=='+')return v;const x=G(v);return Q(x)?x:-x||0}
if(k=='p'){const x=G(V(n[2]));return Q(x)?x:x/100}
if(k=='f'){const f=A[n[1]],a=n[2],r=AR[n[1]];if(!f)return E('#NAME?');if(r&&(a.length<(r/10|0)||a.length>r%10))return V0;return f(a)}
return bn(n[1],V(n[2]),V(n[3]))}
function bn(o,a,b){if(o=='&'){const s=X(a);if(Q(s))return s;const t=X(b);return Q(t)?t:s+t}
if(/^[=<>]/.test(o)){if(Q(a))return a;if(Q(b))return b;const r=z(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
const x=G(a);if(Q(x))return x;const y=G(b);if(Q(y))return y;
if(o=='/')return y==0?D0:H(x/y);if(o!='^')return H(o=='+'?x+y:o=='-'?x-y:x*y);
if(x==0&&y==0)return U0;if(x==0&&y<0)return D0;const p=Math.pow(x,y);return Number.isNaN(p)?U0:H(p)}
const fm=v=>Q(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v||0);
return o.map(f=>{const[c,r]=h(f);return`${f}\t${fm(g(c,r))}\n`}).join('')}
for(const id of fs.readdirSync(I).sort()){const D=O+'/'+id;fs.mkdirSync(D,{recursive:true});fs.writeFileSync(D+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
