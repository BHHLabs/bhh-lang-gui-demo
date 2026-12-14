"use strict";
// Restricted arithmetic interpreter. No eval, no access to browser APIs from source.
(function(root){
const colors=new Map(Object.entries({"đỏ":"#ef4444","do":"#ef4444","red":"#ef4444","xanh_lá":"#22c55e","xanh_la":"#22c55e","green":"#22c55e","xanh_dương":"#3b82f6","xanh_duong":"#3b82f6","blue":"#3b82f6","vàng":"#eab308","vang":"#eab308","yellow":"#eab308","cam":"#f97316","orange":"#f97316","tím":"#a855f7","tim":"#a855f7","purple":"#a855f7","hồng":"#ec4899","hong":"#ec4899","pink":"#ec4899","trắng":"#ffffff","trang":"#ffffff","white":"#ffffff","đen":"#000000","den":"#000000","black":"#000000","xám":"#808080","xam":"#808080","gray":"#808080"}));
function validateStyle(key,value){
 if(key==="color"||key==="background"){if(typeof value!=="string")throw Error("Màu phải là chuỗi");const v=colors.get(value.toLowerCase())||value;if(!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(v))throw Error("Màu không hợp lệ");return v}
 if(["bold","italic","underline","strike"].includes(key)){if(typeof value!=="boolean")throw Error("Thuộc tính cần bật hoặc tắt");return value}
 if(key==="size"){if(!Number.isInteger(value)||value<8||value>72)throw Error("Cỡ chữ từ 8 đến 72");return value}
 if(key==="font"){if(!["sans-serif","serif","monospace"].includes(value))throw Error("Phông chỉ nhận sans-serif, serif, monospace");return value}
 if(key==="align"){const v=new Map([["trái","left"],["giữa","center"],["phải","right"],["left","left"],["center","center"],["right","right"]]).get(value);if(!v)throw Error("Căn chỉ nhận trái, giữa, phải");return v}
 throw Error("Thuộc tính không hợp lệ");
}
function renderOutput(el,result,footer=""){
 const doc=el.ownerDocument;el.replaceChildren();
 for(const [i,line] of result.styles.entries()){
  if(i)el.append(doc.createTextNode("\n"));
  const span=doc.createElement("span");span.textContent=line.text;
  for(const [key,value] of Object.entries(line.style)){
   const v=validateStyle(key,value);
   if(key==="color")span.style.color=v;
   if(key==="background")span.style.backgroundColor=v;
   if(key==="bold")span.style.fontWeight=v?"bold":"normal";
   if(key==="italic")span.style.fontStyle=v?"italic":"normal";
   if(key==="size")span.style.fontSize=v+"px";
   if(key==="font")span.style.fontFamily=v;
   if(key==="align"){span.style.display="inline-block";span.style.width="100%";span.style.textAlign=v}
  }
  const deco=[line.style.underline?"underline":"",line.style.strike?"line-through":""].filter(Boolean).join(" ");if(deco)span.style.textDecoration=deco;
  el.append(span);
 }
 if(footer)el.append(doc.createTextNode(footer));
}


function interpret(source, graphX){
 if(source.length>12000)throw Error("Chương trình quá dài");
 const tokens=[];let pos=0;
 const re=/\s+|#[^\n]*|"(?:[^"\\\n]|\\["\\nrt])*"|\d+(?:\.\d+)?|[\p{L}_][\p{L}\p{M}\p{N}_]*|[⁰¹²³⁴⁵⁶⁷⁸⁹]+|\*\*|==|!=|<=|>=|[+*/%<>=(),;:{}^!×÷−√∛≤≥≠-]/uy;
 const symbols=new Map(Object.entries({"×":"*","÷":"/","−":"-","≤":"<=","≥":">=","≠":"!=","**":"^"}));
 source=source.normalize("NFC");
 while(pos<source.length){re.lastIndex=pos;const m=re.exec(source);if(!m)throw Error("Ký tự không hợp lệ tại "+pos);pos=re.lastIndex;if(!/^\s|^#/.test(m[0]))tokens.push(symbols.get(m[0])??m[0]);}
 let i=0,depth=0;const peek=()=>tokens[i],take=()=>tokens[i++],eat=x=>peek()===x?(i++,true):false,need=x=>{if(!eat(x))throw Error("Thiếu "+x+" tại token "+i);};
 const name=()=>{const t=take();if(!t||!/^\p{L}|^_/u.test(t))throw Error("Cần tên biến");return t;};
 const prec={"==":1,"!=":1,"<":2,">":2,"<=":2,">=":2,"+":3,"-":3,"*":4,"/":4,"%":4,"^":6};
 const supers=/^[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/u;
 function exponent(t){if(t.length>4)throw Error("Số mũ Unicode tối đa 4 chữ số");return Number(Array.from(t,c=>"⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join(""))}
 function expr(min=0){if(++depth>80)throw Error("Biểu thức quá sâu");let t=take(),a;if(t==="("){a=expr();need(")");}else if(t==="-"){a=["neg",expr(6)];}else if(t==="√"||t==="∛"){a=["call",t==="√"?"căn_bậc_hai":"căn_bậc_ba",[expr(7)]];}else if(t&&/^\d/.test(t)){a=["lit",Number(t)];}else if(t&&t.startsWith('"')){a=["lit",JSON.parse(t)];}else if(t&&/^[\p{L}_]/u.test(t)){if(eat("(")){let args=[];if(!eat(")")){do{args.push(expr());}while(eat(","));need(")");}a=["call",t,args];}else a=["var",t];}else throw Error("Biểu thức không hợp lệ");while(true){const next=peek();if(min<=8&&next==="!"){take();a=["call","giai_thừa",[a]];continue}if(min<=8&&next&&supers.test(next)){take();a=["op","^",a,["lit",exponent(next)]];continue}if(!Object.hasOwn(prec,next)||prec[next]<min)break;let op=take();a=["op",op,a,expr(prec[op]+(op==="^"?0:1))];}depth--;return a;}
const styleNames=new Map(Object.entries({"màu":"color","mau":"color","nền":"background","nen":"background","đậm":"bold","dam":"bold","nghiêng":"italic","nghieng":"italic","gạch":"underline","gach":"underline","cỡ":"size","co":"size","gạch_ngang":"strike","gach_ngang":"strike","phông":"font","phong":"font","căn":"align","can":"align"}));
 function printArgs(){let args=[],styles=[],seen=new Set();if(!eat(")")){do{const t=peek(),k=styleNames.get(t);if(k&&(tokens[i+1]===":"||k==="bold"&&(tokens[i+1]===","||tokens[i+1]===")"))){take();if(seen.has(k))throw Error("Thuộc tính trùng: "+t);seen.add(k);styles.push([k,eat(":")?expr():["lit",true]])}else{if(styles.length)throw Error("Giá trị in phải đứng trước thuộc tính");args.push(expr())}}while(eat(","));need(")")}return ["print",args,styles]}
 function block(end){if(++depth>80)throw Error("Khối quá sâu");let out=[];while(i<tokens.length&&peek()!==end){if(eat(";"))continue;let t=take();if(t==="biến"||t==="hằng"){let n=name();need("=");out.push(["decl",n,expr(),t==="hằng"]);}else if(t==="in"){need("(");out.push(printArgs());}else if(t==="nếu"||t==="trong_khi"){let c=expr();need("{");let b=block("}");need("}");let alt=[];if(t==="nếu"&&eat("ngược_lại")){need("{");alt=block("}");need("}");}out.push([t,c,b,alt]);}else {if(!t||! /^[\p{L}_]/u.test(t))throw Error("Lệnh không hợp lệ");need("=");out.push(["set",t,expr()]);}eat(";");}depth--;return out;}
 const graph=graphX!==undefined;const ast=graph?expr():block(null),vars=new Map(),constants=new Set(),output=[],styles=[];let steps=0;
 if(graph){if(i!==tokens.length)throw Error("Chỉ nhập một biểu thức của x");vars.set("x",graphX);}
 function tick(){if(++steps>30000)throw Error("Vượt giới hạn 30.000 bước");}
 const num=x=>{if(typeof x!=="number"||!Number.isFinite(x))throw Error("Cần số hữu hạn");return x;};
 const power=(a,b)=>{if(Math.abs(b)>1024)throw Error("Số mũ vượt 1024");return num(Math.pow(a,b))};
 const factorial=n=>{if(!Number.isInteger(n)||n<0||n>170)throw Error("Giai thừa cần số nguyên 0–170");let r=1;for(let j=2;j<=n;j++)r*=j;return r};
 const gcd=(a,b)=>{if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b))throw Error("UCLN cần số nguyên an toàn");a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
 const builtins=new Map();
 function add(names,n,fn){for(const name of names.split(" "))builtins.set(name,[n,fn])}
 add("căn_bậc_hai can_bac_hai sqrt",1,Math.sqrt);add("căn_bậc_ba can_bac_ba cbrt",1,Math.cbrt);add("trị_tuyệt_đối tri_tuyet_doi abs",1,Math.abs);add("làm_tròn lam_tron round",1,Math.round);add("lũy_thừa luy_thua pow",2,power);add("giai_thừa giai_thua factorial",1,factorial);add("sin",1,Math.sin);add("cos",1,Math.cos);add("tan",1,Math.tan);add("ln",1,Math.log);add("log10",1,Math.log10);add("exp",1,Math.exp);add("sàn san floor",1,Math.floor);add("trần tran ceil",1,Math.ceil);add("nhỏ_nhất nho_nhat min",2,Math.min);add("lớn_nhất lon_nhat max",2,Math.max);add("ucln gcd",2,gcd);add("phần_trăm phan_tram percent",1,n=>n/100);add("radian",1,n=>n*Math.PI/180);add("độ do",1,n=>n*180/Math.PI);
 function ev(a){tick();switch(a[0]){case"lit":return typeof a[1]==="number"?num(a[1]):a[1];case"var":{const n=a[1];if(vars.has(n))return vars.get(n);if(["bật","bat","true","đúng"].includes(n))return true;if(["tắt","tat","false","sai"].includes(n))return false;if(n==="π"||n==="pi")return Math.PI;const suffix=n.match(/^(.+?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/u);if(suffix&&(vars.has(suffix[1])||suffix[1]==="π"||suffix[1]==="pi"))return power(num(vars.has(suffix[1])?vars.get(suffix[1]):Math.PI),exponent(suffix[2]));throw Error("Chưa khai báo: "+n);}case"neg":return num(-num(ev(a[1])));case"call":{let f=builtins.get(a[1]);if(!f||a[2].length!==f[0])throw Error("Hàm hoặc số đối số không hợp lệ");return num(f[1](...a[2].map(x=>num(ev(x)))));}case"op":{let x=ev(a[2]),y=ev(a[3]);switch(a[1]){case"==":return x===y;case"!=":return x!==y;case"<":return num(x)<num(y);case">":return num(x)>num(y);case"<=":return num(x)<=num(y);case">=":return num(x)>=num(y);case"+":return num(num(x)+num(y));case"-":return num(num(x)-num(y));case"*":return num(num(x)*num(y));case"/":if(num(y)===0)throw Error("Chia cho 0");return num(num(x)/y);case"^":return power(num(x),num(y));case"%":if(num(y)===0)throw Error("Chia cho 0");return num(num(x)%y);}}}throw Error("Biểu thức không hỗ trợ");}
 function run(b){for(const a of b){tick();switch(a[0]){case"decl":if(vars.has(a[1]))throw Error("Đã khai báo: "+a[1]);vars.set(a[1],ev(a[2]));if(a[3])constants.add(a[1]);break;case"set":if(!vars.has(a[1])||constants.has(a[1]))throw Error("Không thể gán: "+a[1]);vars.set(a[1],ev(a[2]));break;case"print":if(output.length>=500)throw Error("Quá nhiều dòng kết quả");{const value=a[1].map(ev).join(" "),style=Object.create(null);for(const [key,node] of a[2])style[key]=validateStyle(key,ev(node));output.push(value);styles.push({text:value,style});}break;case"nếu":run(ev(a[1])?a[2]:a[3]);break;case"trong_khi":while(ev(a[1])){tick();run(a[2]);}break;}}}
 if(graph)return num(ev(ast));run(ast);return {output:output.join("\n"),steps,styles};
}
function execute(source){return interpret(source)}
function evaluateExpression(source,x){if(typeof source!=="string"||source.length>256||!Number.isFinite(x))throw Error("Biểu thức tối đa 256 ký tự, x phải hữu hạn");return interpret(source,x)}
const demos={
 maytinh:["Máy tính", "biến a = 25\nbiến b = 5\nin(\"Cộng:\", a+b)\nin(\"Trừ:\", a-b)\nin(\"Nhân:\", a*b)\nin(\"Chia:\", a/b)"],
 giaithua:["Giai thừa","biến n = 6\nbiến i = 1\nbiến k = 1\ntrong_khi i <= n {\n    k = k * i\n    i = i + 1\n}\nin(\"Giai thừa:\", k)"],
 fibonacci:["Fibonacci","biến a = 0\nbiến b = 1\nbiến t = 0\nbiến i = 0\ntrong_khi i < 12 {\n    in(a)\n    t = a+b\n    a = b\n    b = t\n    i = i+1\n}"],
 nguyento:["Kiểm tra số nguyên tố","biến n = 29\nbiến i = 2\nbiến hop = 0\ntrong_khi i*i <= n {\n    nếu n%i == 0 { hop = 1 }\n    i = i+1\n}\nnếu n >= 2 {\n    nếu hop == 0 { in(\"Là số nguyên tố\") } ngược_lại { in(\"Không phải số nguyên tố\") }\n} ngược_lại { in(\"Không phải số nguyên tố\") }"],
 ucln:["Ước chung lớn nhất","biến a = 84\nbiến b = 30\nbiến t = 0\ntrong_khi b != 0 {\n    t = a%b\n    a = b\n    b = t\n}\nin(\"UCLN:\", trị_tuyệt_đối(a))"],
 tong:["Tổng từ 1 đến N","biến n = 100\nbiến i = 1\nbiến tổng = 0\ntrong_khi i <= n {\n    tổng = tổng+i\n    i = i+1\n}\nin(\"Tổng:\", tổng)"],
 laikep:["Lãi kép giả định","biến vốn = 1000000\nbiến năm = 5\nbiến lãi = 0.08\nbiến i = 0\ntrong_khi i < năm {\n    vốn = vốn*(1+lãi)\n    i = i+1\n    in(\"Năm\", i, làm_tròn(vốn))\n}"],
 hinhtron:["Diện tích hình tròn","hằng pi = 3.141592653589793\nbiến r = 5\nin(\"Diện tích:\", pi*r*r)\nin(\"Chu vi:\", 2*pi*r)"],
 pt:["Phương trình bậc hai","biến a = 1\nbiến b = -5\nbiến c = 6\nbiến d = b*b-4*a*c\nnếu a == 0 { in(\"Cần a khác 0\") } ngược_lại {\n    nếu d >= 0 {\n        in(\"x1:\", (-b+căn_bậc_hai(d))/(2*a))\n        in(\"x2:\", (-b-căn_bậc_hai(d))/(2*a))\n    } ngược_lại { in(\"Không có nghiệm thực\") }\n}"],
 chanle:["Chẵn hay lẻ","biến n = 27\nnếu n%2 == 0 { in(\"Số chẵn\") } ngược_lại { in(\"Số lẻ\") }"]
};
root.BHHMath={execute,evaluateExpression,demos,renderOutput};
})(globalThis);