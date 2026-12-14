const products=[
{id:1,name:"高级品牌设计素材包",category:"设计素材",price:19.9,old:39.9,icon:"✦",desc:"适用于个人项目的正版授权设计素材。"},
{id:2,name:"新手建站入门教程",category:"学习教程",price:29.9,old:59.9,icon:"⌘",desc:"从零开始了解网站搭建流程。"},
{id:3,name:"效率工具使用指南",category:"效率工具",price:12.9,old:25.9,icon:"⚡",desc:"整理常用工具与实用工作流程。"},
{id:4,name:"社交媒体模板合集",category:"设计素材",price:16.9,old:32.9,icon:"▧",desc:"可编辑的社交媒体视觉模板。"},
{id:5,name:"数字产品运营课",category:"学习教程",price:49.9,old:99,icon:"◈",desc:"数字商品展示与运营基础知识。"},
{id:6,name:"个人工作流模板",category:"效率工具",price:9.9,old:19.9,icon:"◎",desc:"帮助整理日常任务的模板。"}];
let cart=JSON.parse(localStorage.getItem("demoCart")||"[]"),category="全部";
const grid=document.getElementById("productGrid");
function render(){let q=document.getElementById("search").value.toLowerCase();grid.innerHTML=products.filter(p=>(category==="全部"||p.category===category)&&(p.name+p.desc).toLowerCase().includes(q)).map(p=>`<article class="product"><div class="product-art">${p.icon}</div><h3>${p.name}</h3><p>${p.desc}</p><span class="price">¥${p.price.toFixed(2)}</span><span class="old">¥${p.old.toFixed(2)}</span><button class="buy" onclick="addCart(${p.id})">加入购物车</button></article>`).join("");document.getElementById("cartCount").textContent=cart.reduce((a,b)=>a+b.qty,0)}
function addCart(id){let item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});localStorage.setItem("demoCart",JSON.stringify(cart));render()}
document.getElementById("search").addEventListener("input",render);
document.querySelectorAll(".filters button").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.category;document.querySelectorAll(".filters button").forEach(x=>x.classList.toggle("active",x===b));render()}));
const modal=document.getElementById("modal");
document.getElementById("cartButton").onclick=()=>{document.getElementById("modalTitle").textContent="我的购物车";document.getElementById("modalBody").innerHTML=cart.length?cart.map(c=>{let p=products.find(x=>x.id===c.id);return `<p>${p.name} × ${c.qty}　¥${(p.price*c.qty).toFixed(2)}</p>`}).join("")+`<p><b>合计：¥${cart.reduce((s,c)=>s+products.find(p=>p.id===c.id).price*c.qty,0).toFixed(2)}</b></p><button class="buy" onclick="demoCheckout()">生成演示订单</button>`:"购物车还是空的。";modal.classList.remove("hidden")};
window.demoCheckout=()=>{let no="DEMO-"+Math.floor(1000+Math.random()*9000);localStorage.setItem("demoOrder",no);cart=[];localStorage.setItem("demoCart","[]");render();document.getElementById("modalBody").innerHTML=`<p>演示订单已生成：<b>${no}</b></p><p>此功能不收款、不发货，仅供预览。</p>`};
document.getElementById("closeModal").onclick=()=>modal.classList.add("hidden");
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.add("hidden")});
document.getElementById("lookupButton").onclick=()=>{let v=document.getElementById("orderInput").value.trim();document.getElementById("orderResult").textContent=v&&v===localStorage.getItem("demoOrder")?"找到本机演示订单（非真实订单）。":"未找到本机演示订单。"};
render();
