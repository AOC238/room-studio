#!/usr/bin/env python3
"""Builds the pages from the templates in this folder. The name, address, email, prices and film are set in site.json only."""
import json,re,os,hashlib,datetime
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));T=os.path.join(R,'tools');S=json.load(open(R+'/site.json'))
open(R+'/app/config.js','w').write('/* Made by tools/build.py from site.json. Change site.json instead. */\nexport const SITE = '+json.dumps(S)+';\n')
import subprocess
B=os.environ.get('ESBUILD','/tmp/npm/node_modules/.bin/esbuild');os.makedirs(R+'/dist',exist_ok=True)
for f,o in(('ui','design'),('home','home')):
    if os.path.exists(f'{R}/app/{f}.js'): subprocess.run([B,f'{R}/app/{f}.js','--bundle','--minify','--format=esm','--external:../lib/three.js','--external:./engine-lazy.js',f'--outfile={R}/dist/{o}.js','--log-level=warning'],check=True)
h=hashlib.md5()
for d in('app','lib'):
    for f in sorted(os.listdir(f'{R}/{d}')): h.update(open(f'{R}/{d}/{f}','rb').read())
v=h.hexdigest()[:8];ic=open(T+'/icons.svg').read().strip()
V={**{k:str(x) for k,x in S.items()},'setupt':f"€{S['setup']:,}",'monthlyt':f"€{S['monthly']:,}",'v':v,'icons':ic,'year':str(datetime.date.today().year),'close':'<button class="b sq" data-close aria-label="Close">{{i:x}}</button>'}
def page(src,out):
    if not os.path.exists(f'{T}/{src}'): return
    s=open(f'{T}/{src}').read()
    for _ in range(2):
        s=re.sub(r'\{\{inc:([\w./-]+)\}\}',lambda m:open(f'{T}/{m[1]}').read(),s);s=re.sub(r'\{\{(\w+)\}\}',lambda m:V[m[1]],s);s=re.sub(r'\{\{i:(\w+)\}\}',r'<svg class="i" aria-hidden="true"><use href="#i-\1"/></svg>',s)
    assert '{{' not in s,(src,s[s.index('{{'):][:60]);os.makedirs(os.path.dirname(f'{R}/{out}') or R,exist_ok=True);open(f'{R}/{out}','w').write(s);print(out,len(s))
page('home.html','index.html');page('design.html','design/index.html');page('credits.html','credits/index.html');page('privacy.html','privacy/index.html');page('404.html','404.html')
u=S['url'];day=datetime.date.today().isoformat();open(R+'/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{u}{p}</loc><lastmod>{day}</lastmod></url>\n' for p in('','design/','privacy/','credits/'))+'</urlset>\n');open(R+'/robots.txt','w').write(f'User-agent: *\nAllow: /\nSitemap: {u}sitemap.xml\n')
