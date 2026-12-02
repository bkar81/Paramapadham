# Rebuilds ../index.html (single file, assets embedded), manifest.json, sw.js and icons.  Run: python3 src/build.py
import base64, json, os, shutil, pathlib
H = pathlib.Path(__file__).parent; A = H / 'assets'; D = H.parent
def uri(f, mime): return f'data:{mime};base64,' + base64.b64encode((A / f).read_bytes()).decode()
assets = {'bot': uri('robot.svg', 'image/svg+xml'), 'board': uri('board.webp', 'image/webp'), 'dice_roll': uri('dice_roll.mp3', 'audio/mpeg'), 'faceend': uri('faceend.webp', 'image/webp')}
for c in ['red', 'blue', 'green', 'honey', 'diamond', 'pearl', 'black', 'violet', 'pink', 'lavender']:
    assets['coin_' + c] = uri(f'coin_{c}.webp', 'image/webp'); assets['mat_' + c] = uri(f'mat_{c}.webp', 'image/webp')
for i in range(4): assets[f'face{i}'] = uri(f'face{i}.webp', 'image/webp')
html = (H / 'index.src.html').read_text()
html = html.replace('/*ASSETS*/', 'window.ASSETS=' + json.dumps(assets) + ';').replace('/*ENGINE*/', (H / 'engine.js').read_text())
(D / 'index.html').write_text(html)
for f in ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'favicon-192.png']: shutil.copy(A / f, D / f)
json.dump({"name": "பரமபதம் · Paramapadham", "short_name": "Paramapadham", "start_url": "./", "scope": "./", "display": "fullscreen", "display_override": ["fullscreen", "standalone"],
  "orientation": "any", "background_color": "#2a1209", "theme_color": "#2a1209", "description": "Traditional Tamil Paramapadham (snakes and ladders) board game",
  "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png"}, {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
            {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]},
  open(D / 'manifest.json', 'w'), ensure_ascii=False, indent=1)
(D / 'sw.js').write_text("""const C='paramapadham-v18';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png','favicon-192.png'])));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));});
""")
print('index.html', os.path.getsize(D / 'index.html') // 1024, 'KB')
