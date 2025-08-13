(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))l(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const s of t.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&l(s)}).observe(document,{childList:!0,subtree:!0});function r(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function l(e){if(e.ep)return;e.ep=!0;const t=r(e);fetch(e.href,t)}})();fetch("https://fakestoreapi.com/products").then(i=>i.json()).then(i=>{let o=i.map(r=>`
            <div class="w-[350px] ml-10 mt-4 mb-4 h-[400px] border-[1px] inline-block border-blue-950">
      <img src="${r.image}" class="w-[100px] h-[120px] mx-auto mt-3 object-contain" alt="${r.image}">
      <div class="w-full h-auto flex justify-center items-center">
        <h1 class="mt-3 text-center" style="display: -webkit-box; overflow: hidden; -webkit-line-clamp: 2;  -webkit-box-orient: vertical;">${r.title}</h1>
      </div>
      <div class="w-full h-auto">
        <h2 class="mt-3 text-center text-amber-200 underline underline-offset-4 decoration-dotted  decoration-4 decoration-emerald-700">${r.price}</h2>
      </div>
      <div class="w-full h-auto pl-[5px]">
        <h3 class="mt-5 text-center" style="display: -webkit-box; overflow: hidden; -webkit-line-clamp: 2;  -webkit-box-orient: vertical;">${r.description}</h3>
      </div>
      <div class="w-full h-auto">
        <h4 class="mt-6 text-center">${r.category}</h4>
      </div>
      <div class="relative w-[100%] h-7">
        <span class="absolute bottom-1 left-1 pl-3">${r.rating.rate}</span>
        <span class="absolute bottom-1 right-1 pr-3">${r.rating.count}</span>
      </div>
    </div>
        `);document.querySelector(".card").insertAdjacentHTML("afterbegin",o.join(""))}).catch(()=>{console.log("error")});
