"""Browser checks for the designer. Needs Playwright and a local server: python3 -m http.server 8202 in the repository.
Nothing real is sent: WhatsApp and mail links are caught."""
import sys,json
from playwright.sync_api import sync_playwright
U='http://localhost:8202/room-studio/design/';A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];bad=0;n=0
def ok(c,t):
    global bad,n;n+=1
    if not c: bad+=1
    print('ok  ' if c else 'FAIL',t,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=A)
    for name,w,h,mob in(('computer',1440,860,False),('phone',390,780,True)):
        c=b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob,permissions=['clipboard-read','clipboard-write']);c.route('**/wa.me/**',lambda r:r.fulfill(body='stub'));g=c.new_page();g.set_default_timeout(60000);errs=[];g.on('pageerror',lambda e:errs.append(str(e)));miss=[];g.on('response',lambda r:miss.append(r.url) if r.status>=400 else 0)
        ready=lambda:(g.wait_for_function('window.RS&&RS.E.isReady()'),g.wait_for_timeout(500));T=lambda:g.evaluate('RS.total()');W=g.wait_for_timeout
        g.goto(U);ready();print('--',name);ok(T()==60000,'starts at 60,000')
        g.click('#t-outside');g.click('#roof-slate');W(300);ok(T()==61200,'slate roof 61,200')
        for k in(61650,62100):
            g.click('#t-open');W(500);g.click('#w-1');W(500);g.click('#add-win');W(300);g.click('[data-do=auto]');W(500);ok(T()==k,f'extra window {k:,}')
        # move the selected window by dragging it
        u0=g.evaluate('RS.S.ops.at(-1).u');W(700);xy=g.evaluate('''()=>{const S=RS.S,o=S.ops.at(-1),E=RS.E,p=E.project(o.u,E.TP-1.6,0),r=document.getElementById('gl').getBoundingClientRect(),q=E.project(o.u+.6,E.TP-1.6,0);return [p[0]+r.x,p[1]+r.y,q[0]+r.x,q[1]+r.y]}''')
        g.mouse.move(xy[0],xy[1]);g.mouse.down();
        for i in range(1,9): g.mouse.move(xy[0]+(xy[2]-xy[0])*i/8,xy[1]+(xy[3]-xy[1])*i/8);W(40)
        g.mouse.up();W(500);u1=g.evaluate('RS.S.ops.at(-1).u');ok(abs(u1-u0)>.2 and T()==62100,f'drag the window {u0} to {u1}, price stays 62,100')
        cy=g.evaluate('RS.E.cam.y');g.click('#t-outside');W(500);g.click('#roof-seam');W(300);ok(T()==61700,'standing seam 61,700')
        g.click('#t-open');W(400);g.click('#w-1');W(300);g.locator('[data-sel^="op:"]').last.click();W(300);g.click('[data-do=del]');W(300);ok(T()==61250,'remove one window 61,250')
        g.click('#undo');W(300);ok(T()==61700,'undo 61,700');g.click('#redo');W(300);ok(T()==61250,'redo 61,250')
        g.click('#save');W(800);g.click('#d-saved [data-close]');before=g.evaluate('JSON.stringify(RS.S)')
        g.reload();ready();ok(g.evaluate('JSON.stringify(RS.S)')==before and T()==61250,'refresh keeps the design')
        link=g.evaluate('RS.link()');c2=b.new_context(viewport={'width':w,'height':h});q=c2.new_page();q.goto(link);q.wait_for_function('window.RS');ok(q.evaluate('JSON.stringify(RS.S)')==before and q.evaluate('RS.total()')==61250,'shared copy in a clean browser matches');c2.close()
        g.evaluate("document.getElementById('reset').click()");W(400);ok(T()==60000,'reset 60,000');g.click('#save');W(800);g.locator('[data-open="1"]').click();W(700);ok(T()==61250,'open a saved design')
        # furniture: tap to place, drag, rotate, keyboard
        g.click('#t-items');W(500);k0=g.evaluate('RS.S.items.length');g.click('#add-plant2');W(300);pt=g.evaluate('''()=>{const E=RS.E,p=E.project(1.6,.3,3.2),r=document.getElementById('gl').getBoundingClientRect();return [p[0]+r.x,p[1]+r.y]}''');(g.touchscreen.tap if mob else g.mouse.click)(*pt);W(500);ok(g.evaluate('RS.S.items.length')==k0+1,'tap a spot to place a plant')
        x0=g.evaluate('[RS.S.items.at(-1).x,RS.S.items.at(-1).z]');g.click('[data-nudge="0,-1"]');W(300);ok(g.evaluate('RS.S.items.at(-1).z')<x0[1],'move with a button');g.focus('#gl');g.keyboard.press('ArrowLeft');W(300);ok(g.evaluate('RS.S.items.at(-1).x')<x0[0],'move with the keyboard');g.keyboard.press('Delete');W(300);ok(g.evaluate('RS.S.items.length')==k0,'delete with the keyboard')
        g.click('#it-0');W(300);r0=g.evaluate('RS.S.items[0].r');g.click('[data-do=rot]');W(400);print('    rotate',r0,g.evaluate('RS.S.items[0].r'))
        if not mob:
            bx=g.locator('#add-arm').bounding_box();pt=g.evaluate('''()=>{const E=RS.E,p=E.project(1.6,.3,3.1),r=document.getElementById('gl').getBoundingClientRect();return [p[0]+r.x,p[1]+r.y]}''');k0=g.evaluate('RS.S.items.length');g.mouse.move(bx['x']+30,bx['y']+30);g.mouse.down();g.mouse.move(bx['x']-40,bx['y']+20,steps=4);g.mouse.move(*pt,steps=8);W(200);g.screenshot(path='/tmp/new/drag.png');g.mouse.up();W(500);ok(g.evaluate('RS.S.items.length')==k0+1,'drag a card from the panel into the room')
            g.click('#t-open');W(600);g.click('#w-1');W(600);bx=g.locator('#add-wins').bounding_box();pt=g.evaluate('''()=>{const E=RS.E,L=E.layout(),o=RS.C.autoOpen(RS.S,L,'wins',1),p=E.project(o.u,2,0),r=document.getElementById('gl').getBoundingClientRect();return [p[0]+r.x,p[1]+r.y]}''');k0=g.evaluate('RS.S.ops.length');g.mouse.move(bx['x']+30,bx['y']+30);g.mouse.down();g.mouse.move(bx['x']-60,bx['y']+20,steps=4);g.mouse.move(*pt,steps=8);g.mouse.up();W(500);ok(g.evaluate('RS.S.ops.length')==k0+1,'drag a window from the panel onto a wall')
        # words never spill out of their buttons, and the chosen one is always in sight
        SP=lambda:g.evaluate("[...document.querySelectorAll('button,.wm')].filter(b=>{const r=b.getBoundingClientRect();return r.width&&!b.closest('dialog')&&(b.scrollWidth>b.clientWidth+1||b.matches('.gp *')&&b.scrollHeight>b.clientHeight+1)}).map(b=>b.textContent.slice(0,20))")
        for W2 in((360,390,430) if mob else(900,1440)):
            g.set_viewport_size({'width':W2,'height':h});W(200);bad2=[]
            for t in('building','outside','open','items','inside'): g.click('#t-'+t);W(150);bad2+=SP()
            for r in g.evaluate("[...document.querySelectorAll('[data-room]')].map(b=>b.dataset.room)"):
                g.evaluate(f"document.querySelector('[data-room={r}]').click()");W(80);bad2+=SP();bad2+=g.evaluate("(()=>{const r=document.getElementById('rooms').getBoundingClientRect(),a=document.querySelector('#rooms [aria-pressed=true]').getBoundingClientRect();return a.left>=r.left-1&&a.right<=r.right+1?[]:['hidden '+a.left]})()")
            ok(not bad2,f'{W2}px button words fit {bad2[:4]}');g.screenshot(path=f'/tmp/new/rooms{W2}.png')
        g.set_viewport_size({'width':w,'height':h});W(200)
        # every building and view
        for k in('corner','room','sauna','garage','pod','home'):
            g.click('#t-building');W(200);g.click('#b-'+k);W(600);ok(T()==g.evaluate(f"RS.C.PRICES['base:{k}']"),k+' at its base price')
            for v in('cut','plan','in','out'): g.click(f'[data-view={v}]');W(150)
        g.fill('#r-w','12');W(200);g.dispatch_event('#r-w','change');W(400);ok(g.evaluate('RS.S.w')==12 and T()>60000,'wider home costs more')
        # enquiry matches the design, and closing it loses nothing
        s0=g.evaluate('JSON.stringify(RS.S)');g.click('#enq2' if mob else '#enq');g.wait_for_selector('#d-enq[open]');t=g.inner_text('#en-m');ok('Nothing has been sent' in t and '12.0 × 4.6 m' in t and g.evaluate('RS.C.euro(RS.total())') in t,'enquiry shows this design and total');a=g.get_attribute('#en-m figure img','src');ok(g.locator('#en-m img').count()==4,'outside, roof off, plan and inside');g.screenshot(path=f'/tmp/new/enq-{name}.png');g.click('#d-enq [data-close]');ok(g.evaluate('JSON.stringify(RS.S)')==s0,'nothing lost after closing')
        g.click('#t-outside');W(200);g.click('#clad-cedar');W(400);g.click('#enq2' if mob else '#enq');g.wait_for_selector('#d-enq[open]');ok('Red cedar' in g.inner_text('#en-m') and g.get_attribute('#en-m figure img','src')!=a,'enquiry changes with the design');g.click('#d-enq [data-close]')
        # share
        g.click('#share');g.wait_for_selector('#d-share[open]',timeout=90000);W(300);g.locator('#sh-i').screenshot(path=f'/tmp/new/sheet-{name}.png');g.click('#sh-c');W(300);ok(g.evaluate('navigator.clipboard.readText()')==g.evaluate('RS.link()'),'copy link');ok(g.evaluate('RS.link()') in g.evaluate('RS.msgT()'),'WhatsApp text holds the same link');g.click('#d-share [data-close]')
        # garden photo and price editing
        g.locator('[data-view=photo]').click();W(300);g.click('[data-do=sample]');W(1500);g.screenshot(path=f'/tmp/new/photo-{name}.png');ok(g.evaluate('RS.E.view')=='photo','garden photo');g.click('[data-view=out]');W(300)
        g.click('#sumb');g.click('#pr-b');g.fill('[data-price="clad:cedar"]','2000');W(200);d=T();g.click('#pr-r');W(200);ok(d-T()==400,'edited example price changes the total, and can be put back');g.click('#d-price [data-close]')
        ok(g.evaluate('document.documentElement.scrollWidth')<=w,'no sideways scroll');ok(not errs,'no errors '+str(errs[:2]));ok(not miss,'no missing files '+str(miss[:3]));c.close()
print(f'{n-bad} of {n} checks passed');sys.exit(bad>0)
