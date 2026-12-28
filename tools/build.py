#!/usr/bin/env python3
"""Builds the pages from the templates in this folder. The name, address, email and film are set in site.json only."""
import json,re,os,hashlib,datetime
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));T=os.path.join(R,'tools');S=json.load(open(R+'/site.json'))
open(R+'/app/config.js','w').write('/* Made by tools/build.py from site.json. Change site.json instead. */\nexport const SITE = '+json.dumps(S)+';\n')
import subprocess
B=os.environ.get('ESBUILD','/tmp/npm/node_modules/.bin/esbuild');os.makedirs(R+'/dist',exist_ok=True)
for f in os.listdir(R+'/dist'): os.remove(R+'/dist/'+f)
run=lambda *a:subprocess.run([B,*a,'--bundle','--minify','--format=esm','--log-level=warning'],check=True)
run(R+'/app/engine.js','--external:../lib/three.js',f'--outfile={R}/dist/engine.js')
ev=hashlib.md5(open(R+'/dist/engine.js','rb').read()).hexdigest()[:8]
for f,o in(('ui','design'),('home','home')):
    run(f'{R}/app/{f}.js','--external:./engine.js',f'--outfile={R}/dist/{o}.js');q=f'{R}/dist/{o}.js';c=open(q).read();c=c.replace('"./engine.js"',f'"./engine.js?{ev}"');open(q,'w').write(c)
h=hashlib.md5()
for d in('app','lib'):
    for f in sorted(os.listdir(f'{R}/{d}')): h.update(open(f'{R}/{d}/{f}','rb').read())
v=h.hexdigest()[:8];ic=open(T+'/icons.svg').read().strip()
V={**{k:str(x) for k,x in S.items()},'v':v,'icons':ic,'feeline':f'<p class="ld fee">{S["fees"]}</p>' if S.get('fees') else '','howsent':'The form sends your details to us by email through a Google service.' if S.get('demoEndpoint') else f'The form writes an email for you to send from your own email app to {S["demoEmail"]}.','year':str(datetime.date.today().year),'close':'<button class="b sq" data-close aria-label="Close">{{i:x}}</button>'}
def page(src,out):
    if not os.path.exists(f'{T}/{src}'): return
    s=open(f'{T}/{src}').read()
    for _ in range(3):
        s=re.sub(r'\{\{inc:([\w./-]+)\}\}',lambda m:open(f'{T}/{m[1]}').read(),s);s=re.sub(r'\{\{(\w+)\}\}',lambda m:V[m[1]],s);s=re.sub(r'\{\{i:(\w+)\}\}',r'<svg class="i" aria-hidden="true"><use href="#i-\1"/></svg>',s)
    assert '{{' not in s,(src,s[s.index('{{'):][:60]);os.makedirs(os.path.dirname(f'{R}/{out}') or R,exist_ok=True);open(f'{R}/{out}','w').write(s);print(out,len(s))
if os.path.exists(R+'/assets/img/s-plan.webp'): subprocess.run(['node',T+'/mail.mjs'],check=True)
page('home.html','index.html');page('design.html','design/index.html');page('credits.html','credits/index.html');page('privacy.html','privacy/index.html');page('404.html','404.html')
u=S['url'];day=datetime.date.today().isoformat();open(R+'/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{u}{p}</loc><lastmod>{day}</lastmod></url>\n' for p in('','design/','privacy/','credits/'))+'</urlset>\n');open(R+'/robots.txt','w').write(f'User-agent: *\nAllow: /\nSitemap: {u}sitemap.xml\n')
