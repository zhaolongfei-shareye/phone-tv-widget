(function(){
var s=document.currentScript;
if(!s){var ss=document.getElementsByTagName("script");s=ss[ss.length-1];}
var net=(s.getAttribute("data-net")||"").trim();
var n=parseInt(s.getAttribute("data-n"),10);
if(!n||n<1)n=8;if(n>25)n=25;
var box=document.createElement("div");
box.style.cssText="font:14px/1.45 -apple-system,'Segoe UI',Roboto,sans-serif;border:1px solid #2a2d36;border-radius:10px;padding:12px 14px;background:#12141b;color:#e8eaf0;max-width:420px;box-sizing:border-box";
box.textContent="Loading tonight's TV schedule\u2026";
s.parentNode.insertBefore(box,s.nextSibling);
function A(text,href){var a=document.createElement("a");a.href=href;a.textContent=text;a.style.cssText="color:#7fb2ff;text-decoration:none";return a;}
fetch("https://phone-tv.com/embed/data?net="+encodeURIComponent(net)+"&n="+n)
.then(function(r){return r.json();})
.then(function(d){
box.textContent="";
var h=document.createElement("div");
h.style.cssText="display:flex;justify-content:space-between;gap:10px;align-items:baseline;margin-bottom:6px";
var t=document.createElement("b");
t.textContent=(d.net?d.net+" tonight":"On TV tonight")+(d.day?" \u00b7 "+d.day:"");
h.appendChild(t);
h.appendChild(A("phone\u00b7tv","https://phone-tv.com/?utm_source=widget&utm_medium=embed"));
box.appendChild(h);
var ul=document.createElement("ul");
ul.style.cssText="list-style:none;margin:0;padding:0";
(d.items||[]).forEach(function(it){
var li=document.createElement("li");
li.style.cssText="display:flex;gap:8px;padding:4px 0;border-top:1px solid #23262e";
var tm=document.createElement("span");
tm.textContent=it.t;
tm.style.cssText="color:#9aa3b5;min-width:52px;font-variant-numeric:tabular-nums";
li.appendChild(tm);
var inner=document.createElement("div");
inner.appendChild(A(it.n,"https://phone-tv.com/tv/"+encodeURIComponent(it.id)));
if(!net&&it.net){inner.appendChild(document.createTextNode(" \u00b7 "));inner.appendChild(A(it.net,"https://phone-tv.com/network/"+it.net.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")));}
li.appendChild(inner);
ul.appendChild(li);
});
box.appendChild(ul);
var f=document.createElement("div");
f.style.cssText="margin-top:8px;font-size:12px";
f.appendChild(A("Full TV guide \u2192","https://phone-tv.com/?utm_source=widget&utm_medium=embed"));
box.appendChild(f);
})
.catch(function(){box.textContent="phone\u00b7tv schedule unavailable right now.";});
})();
