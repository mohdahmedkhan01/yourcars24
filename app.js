/* ===== EDIT THESE ===== */
var SITE={name:"YourCars24",phone:"+91 00000 00000",wa:"910000000000",addr:"Add your showroom address, Hyderabad",hours:"Mon to Sat, 10:00 am to 8:00 pm. Sunday by appointment."};
/* To add a car: copy a line below. For real photos put files in /images and set img:["images/swift-1.jpg","images/swift-2.jpg"] */
var CARS=[
{id:"swift-vxi-2021",n:"Maruti Swift VXi",y:2021,t:"hatch",km:28400,f:"Petrol",o:1,p:5.85,c:"#c3262e",img:[]},
{id:"creta-sx-2020",n:"Hyundai Creta SX",y:2020,t:"suv",km:41000,f:"Diesel",o:1,p:11.9,c:"#eceff0",img:[]},
{id:"city-zx-2019",n:"Honda City ZX",y:2019,t:"sedan",km:52300,f:"Petrol",o:2,p:8.75,c:"#3b444b",img:[]},
{id:"nexon-xz-2021",n:"Tata Nexon XZ+",y:2021,t:"suv",km:33900,f:"Petrol",o:1,p:9.45,c:"#1f5f99",img:[]},
{id:"i20-asta-2022",n:"Hyundai i20 Asta",y:2022,t:"hatch",km:18200,f:"Petrol",o:1,p:8.3,c:"#eceff0",tag:"Just in",img:[]},
{id:"slavia-style-2022",n:"Skoda Slavia Style",y:2022,t:"sedan",km:21000,f:"Petrol",o:1,p:12.1,c:"#2f6b4f",img:[]},
{id:"seltos-htx-2021",n:"Kia Seltos HTX",y:2021,t:"suv",km:36500,f:"Diesel",o:1,p:12.8,c:"#3b444b",img:[]},
{id:"crysta-2018",n:"Toyota Innova Crysta",y:2018,t:"suv",km:78000,f:"Diesel",o:2,p:16.5,c:"#eceff0",img:[]}
];
var COLORS=[["Pearl white","#eceff0"],["Graphite","#3b444b"],["Signal red","#c3262e"],["Ocean blue","#1f5f99"],["Forest","#2f6b4f"]];
var BODY={hatch:["M20 90 L28 70 Q34 60 52 56 L100 52 Q118 28 150 26 L200 26 Q228 28 246 52 L284 58 Q300 62 302 80 L302 92 L20 92Z","M108 54 Q122 34 150 32 L196 32 Q218 34 232 54Z"],sedan:["M12 90 L20 72 Q26 64 44 60 L96 56 Q122 30 160 28 L206 28 Q236 32 252 54 L296 60 Q312 64 314 80 L314 92 L12 92Z","M104 58 Q126 36 160 34 L204 34 Q228 38 242 58Z"],suv:["M16 92 L20 66 Q24 56 42 52 L84 48 Q96 22 130 20 L220 20 Q250 22 262 50 L296 56 Q308 60 310 76 L310 92Z","M92 50 Q102 28 132 26 L216 26 Q242 28 254 50Z"]};
var $=function(s){return document.querySelector(s)},fmt=function(n){return n.toLocaleString("en-IN")};
function svg(t,c,l){var w=t==="sedan"?[82,252]:t==="suv"?[78,250]:[78,244];return '<svg viewBox="0 0 330 120" role="img" aria-label="'+l+'"><ellipse cx="165" cy="112" rx="140" ry="5" fill="#000" opacity=".15"/><path d="'+BODY[t][0]+'" fill="'+c+'" stroke="#000" stroke-opacity=".35" stroke-width="1.5"/><path d="'+BODY[t][1]+'" fill="#9fc4d6" opacity=".75"/>'+w.map(function(x){return '<circle cx="'+x+'" cy="94" r="19" fill="#1a1d20"/><circle cx="'+x+'" cy="94" r="9" fill="#aab3b8"/>'}).join("")+'</svg>'}
function pic(c){return c.img.length?'<img src="'+c.img[0]+'" alt="'+c.n+'" loading="lazy">':svg(c.t,c.c,c.n)}
function emi(l,yrs,rate){var P=l*1e5*.8,r=rate/1200,n=yrs*12;return Math.round(P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1)/100)*100}
function card(c){return '<article class="car"><a class="pic" href="car?id='+c.id+'">'+pic(c)+'</a><div class="body">'+(c.tag?'<span class="tag">'+c.tag+'</span>':'')+'<h3>'+c.n+'</h3><div class="meta">'+c.y+' · '+fmt(c.km)+' km · '+c.f+'</div><div class="price">₹'+c.p.toFixed(2)+' lakh</div><div class="emi">EMI from ₹'+fmt(emi(c.p,5,9.5))+' a month</div><a class="btn" href="car?id='+c.id+'">View details</a></div></article>'}
function wa(text){return "https://wa.me/"+SITE.wa+"?text="+encodeURIComponent(text)}

/* shared header + footer */
var page=document.body.dataset.page,nav=[["index","Home"],["cars","Cars"],["sell","Sell your car"],["contact","Contact"]];
$("#hdr").innerHTML='<div class="wrap"><a class="logo" href="index">Your<b>Cars</b>24</a><nav>'+nav.map(function(x){return '<a href="'+x[0]+'"'+(x[0]===page?' aria-current="page"':'')+'>'+x[1]+'</a>'}).join("")+'<a class="btn" href="'+wa("Hi, I would like to book a test drive.")+'">WhatsApp us</a></nav></div>';
$("#ftr").innerHTML='<div class="wrap"><span>© 2026 '+SITE.name+'. All rights reserved.</span><span>Prices and availability change daily. Call '+SITE.phone+' to confirm.</span></div>';

/* forms that open WhatsApp with the details filled in */
function waForm(f,intro){f.addEventListener("submit",function(e){e.preventDefault();var t=intro+"\n";[].forEach.call(f.elements,function(el){if(el.name&&el.value)t+=el.name+": "+el.value+"\n"});window.open(wa(t),"_blank")})}

if(page==="index"){
  var h=$("#heroCar"),sw=$("#swatches");function set(i){h.innerHTML=svg("suv",COLORS[i][1],"SUV in "+COLORS[i][0]);[].forEach.call(sw.querySelectorAll("button"),function(b,j){b.setAttribute("aria-pressed",j===i)})}
  COLORS.forEach(function(c,i){var b=document.createElement("button");b.style.background=c[1];b.title=c[0];b.setAttribute("aria-label",c[0]);b.onclick=function(){set(i)};sw.appendChild(b)});set(2);
  $("#featured").innerHTML=CARS.slice(0,4).map(card).join("");
}
if(page==="cars"){
  var type=new URLSearchParams(location.search).get("type")||"all",g=$("#grid"),bd=$("#budget");
  function draw(){var m=+bd.value,l=CARS.filter(function(c){return(type==="all"||c.t===type)&&c.p<=m});g.innerHTML=l.length?l.map(card).join(""):'<div class="empty">No cars match these filters. Try a higher budget or another body type.</div>';[].forEach.call(document.querySelectorAll(".chip"),function(x){x.setAttribute("aria-pressed",x.dataset.t===type)})}
  $("#chips").addEventListener("click",function(e){var t=e.target.closest(".chip");if(t){type=t.dataset.t;draw()}});bd.onchange=draw;draw();
}
if(page==="car"){
  var c=CARS.filter(function(x){return x.id===new URLSearchParams(location.search).get("id")})[0],box=$("#detail");
  if(!c){box.innerHTML='<div class="empty">This car is no longer available. <a href="cars">See all cars</a></div>'}
  else{document.title=c.n+" | "+SITE.name;
    var g2=c.img.length?'<img id="big" src="'+c.img[0]+'" alt="'+c.n+'" style="width:100%;border-radius:10px"><div class="thumbs">'+c.img.map(function(s,i){return '<button aria-pressed="'+(i===0)+'" data-s="'+s+'" aria-label="Photo '+(i+1)+'"><img src="'+s+'" alt=""></button>'}).join("")+'</div>':svg(c.t,c.c,c.n);
    box.innerHTML='<div class="two"><div class="panel">'+g2+'</div><div><h1 style="font-size:clamp(30px,4vw,44px)">'+c.n+'</h1><div class="price" style="font-size:32px">₹'+c.p.toFixed(2)+' lakh</div><table><tr><td>Year</td><td>'+c.y+'</td></tr><tr><td>Kilometres</td><td>'+fmt(c.km)+' km</td></tr><tr><td>Fuel</td><td>'+c.f+'</td></tr><tr><td>Owner</td><td>'+(c.o===1?"1st owner":c.o+"nd owner")+'</td></tr><tr><td>Body</td><td>'+{hatch:"Hatchback",sedan:"Sedan",suv:"SUV"}[c.t]+'</td></tr></table>'+
    '<div class="panel"><label>Loan tenure: <span id="yv">5</span> years<input type="range" id="yr" min="1" max="7" value="5"></label><label>Interest rate: <span id="rv">9.5</span>%<input type="range" id="rt" min="7" max="16" step=".5" value="9.5"></label><p style="margin:12px 0 0">EMI: <b id="emiv"></b> a month <span class="meta">(20% down payment)</span></p></div>'+
    '<div class="cta" style="margin-top:16px"><a class="btn" href="'+wa("Hi, I am interested in the "+c.n+" ("+c.y+"), listed at ₹"+c.p.toFixed(2)+" lakh. Is it available?")+'">Ask on WhatsApp</a><a class="btn alt" href="tel:'+SITE.phone.replace(/ /g,"")+'">Call showroom</a></div></div></div>';
    function up(){var y=+$("#yr").value,r=+$("#rt").value;$("#yv").textContent=y;$("#rv").textContent=r;$("#emiv").textContent="₹"+fmt(emi(c.p,y,r))}
    $("#yr").oninput=up;$("#rt").oninput=up;up();
    [].forEach.call(document.querySelectorAll(".thumbs button"),function(b){b.onclick=function(){$("#big").src=b.dataset.s;[].forEach.call(document.querySelectorAll(".thumbs button"),function(x){x.setAttribute("aria-pressed",x===b)})}})}
}
if(page==="sell")waForm($("#sellForm"),"Hi, I want to sell my car:");
if(page==="contact"){waForm($("#contactForm"),"Hi, I would like to book a test drive:");$("#addr").textContent=SITE.addr;$("#hrs").textContent=SITE.hours;$("#tel").textContent=SITE.phone;$("#tel").href="tel:"+SITE.phone.replace(/ /g,"")}
