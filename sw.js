'use strict';
const CACHE='professional-new-v1.6';
const ROOT=new URL('./',self.location.href);
const FILES=['index.html','style.css?v=16','app.js?v=16','engine.js?v=16','machines.json?v=16','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES.map(p=>new Request(new URL(p,ROOT),{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('professional-new-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const r=event.request;const u=new URL(r.url);if(r.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;if(r.mode==='navigate'){event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(new URL('index.html',ROOT)))||fetch(r);})());return;}event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(r))||fetch(r);})());});
