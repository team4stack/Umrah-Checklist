"""Run against the local Worker only. Requires Playwright, Chromium and PyMuPDF."""
from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import fitz
import shutil
url="http://localhost:8787"
expect.set_options(timeout=8000)
pw=Path('.dev.vars').read_text().strip().split('=',1)[1]
with sync_playwright() as p:
    args=dict(executable_path=shutil.which("chromium"),headless=True)
    b=p.chromium.launch(**args)
    second=p.chromium.launch(**args)
    mobile=dict(viewport={"width":360,"height":740},is_mobile=True,has_touch=True)
    a=b.new_page(**mobile)
    other=second.new_page()
    admin=b.new_page()
    for page in [a,other,admin]:
        page.set_default_timeout(5500)
        page.on('pageerror',lambda err:print(err))
    admin.goto(url+'/admin')
    admin.fill('[name=password]',pw)
    admin.click('button')
    expect(admin.locator('.metrics')).to_be_visible()
    initial=int(admin.locator('.metrics strong').first.inner_text())
    for page in [a,other]:
        page.goto(url)
        if page==a:page.screenshot(path='/tmp/home.png',full_page=True)
        if page==other:page.screenshot(path='/tmp/desktop.png')
        page.fill('#name','Test same')
        page.reload()
        expect(page.locator('#name')).to_have_value('Test same')
        expect(page.locator('form input[type=checkbox]')).to_have_count(0)
        page.click('header button')
        expect(page.locator('form input[type=checkbox]')).to_have_count(0)
        page.click('header button')
        page.click('.primary')
        expect(page.locator('.sticky')).to_be_visible()
    def item(page,i=0):
        return page.locator('.row input').nth(i)
    def saved(page):
        expect(page.locator('[role=status]')).to_contain_text('Save ho gaya')
    item(a).check()
    saved(a)
    a.locator('.naBtn').nth(1).click()
    saved(a)
    expect(a.locator('.totals')).to_contain_text('155 baqi')
    expect(item(other)).not_to_be_checked()
    expect(admin.locator('.metrics strong').first).to_have_text(str(initial+2))
    expect(admin.locator('.admin>details').filter(has_text='155 baqi').first).to_be_visible()
    a.reload()
    expect(a.locator('.wrap h1')).to_contain_text('Test same')
    expect(item(a)).to_be_checked()
    a.screenshot(path='/tmp/list.png')
    a.click('header button')
    expect(a.locator('[dir=rtl]').first).to_be_visible()
    a.screenshot(path='/tmp/urdu.png')
    assert a.evaluate('document.documentElement.scrollWidth<=innerWidth')
    a.click('header button')
    a.context.set_offline(True)
    item(a).uncheck()
    expect(a.locator('[role=status]')).to_contain_text('Offline')
    a.context.set_offline(False)
    saved(a)
    a.reload()
    expect(a.locator('.sticky')).to_be_visible()
    expect(item(a)).not_to_be_checked()
    a.click('.actions details:first-of-type summary')
    link=a.locator('[aria-label="Private link"]').input_value()
    resume=second.new_page()
    resume.goto(link)
    expect(resume.locator('.naBtn').nth(1)).to_have_attribute('aria-pressed','true')
    assert 'resume' not in resume.url
    assert a.evaluate("""async()=> (await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'list'})})).status""")==401
    def call(data):
        return a.evaluate('''async data=> (await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})).status''', data)
    assert call(dict(op='read',token='0'*64))==404
    assert call(dict(op='save',token='0'*64,patch={'doc-01':'done'}))==404
    assert call(dict(op='save',token='0'*64,patch={'doc-99':'done'}))==400
    assert call(dict(op='start',token='0'*64,name='   '))==400
    assert call(dict(op='remove',id='1',confirm=True))==401
    assert call(dict(op='login',password='wrong'))==401
    a.fill('input[type=search]','passport')
    a.click('.wrap>details summary')
    for mode in ['list','bags','card']:
        a.evaluate('(mode)=>document.body.dataset.print=mode',mode)
        pdf=fitz.open(stream=a.pdf(format='A4'),filetype='pdf')
        content=''.join(pg.get_text() for pg in pdf)
        print(mode,len(pdf),content[:50])
        if mode=='list':
            assert 'Wapsi' in content and 'Original passport' in content and 'UMRAH PILGRIM' not in content
        else:
            assert 'UMRAH PILGRIM' in content and 'Wapsi' not in content
            assert ('Bag No' in content)==(mode=='bags')
    for page in [a,other]:
        page.once('dialog',lambda dialog:dialog.accept())
        page.click('.danger')
        expect(page.locator('#name')).to_have_value('')
    expect(admin.locator('.metrics strong').first).to_have_text(str(initial))
    print('passed')
