"use strict";
// Restricted arithmetic interpreter. No eval, no access to browser APIs from source.
(function(root){
function execute(source){
 if(source.length>12000)throw Error("Chương trình quá dài");
 const tokens=[];let pos=0;
 const re=/\s+|#[^\n]*|"(?:[^"\\\n]|\\["\\nrt])*"|\d+(?:\.\d+)?|[\p{L}_][\p{L}\p{M}\p{N}_]*|==|!=|<=|>=|[+*/%<>=(),;{}-]/uy;
 source=source.normalize("NFC");
 while(pos<source.length){re.lastIndex=pos;const m=re.exec(source);if(!m)throw Error("Ký tự không hợp lệ tại "+pos);pos=re.lastIndex;if(!/^\s|^#/.test(m[0]))tokens.push(m[0]);}
 let i=0,depth=0;const peek=()=>tokens[i],take=()=>tokens[i++],eat=x=>peek()===x?(i++,true):false,need=x=>{if(!eat(x))throw Error("Thiếu "+x+" tại token "+i);};
 const name=()=>{const t=take();if(!t||!/^\p{L}|^_/u.test(t))throw Error("Cần tên biến");return t;};
 const prec={"==":1,"!=":1,"<":2,">":2,"<=":2,">=":2,"+":3,"-":3,"*":4,"/":4,"%":4};
 function expr(min=0){if(++depth>80)throw Error("Biểu thức quá sâu");let t=take(),a;if(t==="("){a=expr();need(")");}else if(t==="-"){a=["neg",expr(5)];}else if(t&&/^\d/.test(t)){a=["lit",Number(t)];}else if(t&&t.startsWith('"')){a=["lit",JSON.parse(t)];}else if(t&&/^[\p{L}_]/u.test(t)){if(eat("(")){let args=[];if(!eat(")")){do{args.push(expr());}while(eat(","));need(")");}a=["call",t,args];}else a=["var",t];}else throw Error("Biểu thức không hợp lệ");while(prec[peek()]>=min&&prec[peek()]!==undefined){let op=take();a=["op",op,a,expr(prec[op]+1)];}depth--;return a;}
 function block(end){if(++depth>80)throw Error("Khối quá sâu");let out=[];while(i<tokens.length&&peek()!==end){if(eat(";"))continue;let t=take();if(t==="biến"||t==="hằng"){let n=name();need("=");out.push(["decl",n,expr(),t==="hằng"]);}else if(t==="in"){need("(");let args=[];if(!eat(")")){do{args.push(expr());}while(eat(","));need(")");}out.push(["print",args]);}else if(t==="nếu"||t==="trong_khi"){let c=expr();need("{");let b=block("}");need("}");let alt=[];if(t==="nếu"&&eat("ngược_lại")){need("{");alt=block("}");need("}");}out.push([t,c,b,alt]);}else {if(!t||! /^[\p{L}_]/u.test(t))throw Error("Lệnh không hợp lệ");need("=");out.push(["set",t,expr()]);}eat(";");}depth--;return out;}
 const ast=block(null),vars=new Map(),constants=new Set(),output=[];let steps=0;
 function tick(){if(++steps>30000)throw Error("Vượt giới hạn 30.000 bước");}
 const num=x=>{if(typeof x!=="number"||!Number.isFinite(x))throw Error("Cần số hữu hạn");return x;};
 const builtins=new Map([["căn_bậc_hai",[1,Math.sqrt]],["trị_tuyệt_đối",[1,Math.abs]],["làm_tròn",[1,Math.round]],["lũy_thừa",[2,Math.pow]]]);
 function ev(a){tick();switch(a[0]){case"lit":return a[1];case"var":if(!vars.has(a[1]))throw Error("Chưa khai báo: "+a[1]);return vars.get(a[1]);case"neg":return num(-num(ev(a[1])));case"call":{let f=builtins.get(a[1]);if(!f||a[2].length!==f[0])throw Error("Hàm hoặc số đối số không hợp lệ");return num(f[1](...a[2].map(x=>num(ev(x)))));}case"op":{let x=ev(a[2]),y=ev(a[3]);switch(a[1]){case"==":return x===y;case"!=":return x!==y;case"<":return num(x)<num(y);case">":return num(x)>num(y);case"<=":return num(x)<=num(y);case">=":return num(x)>=num(y);case"+":return num(num(x)+num(y));case"-":return num(num(x)-num(y));case"*":return num(num(x)*num(y));case"/":if(num(y)===0)throw Error("Chia cho 0");return num(num(x)/y);case"%":if(num(y)===0)throw Error("Chia cho 0");return num(num(x)%y);}}}throw Error("Biểu thức không hỗ trợ");}
 function run(b){for(const a of b){tick();switch(a[0]){case"decl":if(vars.has(a[1]))throw Error("Đã khai báo: "+a[1]);vars.set(a[1],ev(a[2]));if(a[3])constants.add(a[1]);break;case"set":if(!vars.has(a[1])||constants.has(a[1]))throw Error("Không thể gán: "+a[1]);vars.set(a[1],ev(a[2]));break;case"print":if(output.length>=500)throw Error("Quá nhiều dòng kết quả");output.push(a[1].map(ev).join(" "));break;case"nếu":run(ev(a[1])?a[2]:a[3]);break;case"trong_khi":while(ev(a[1])){tick();run(a[2]);}break;}}}
 run(ast);return {output:output.join("\n"),steps};
}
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
root.BHHMath={execute,demos};
})(globalThis);