from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import shutil
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('chromium'))
    page=b.new_page(viewport={"width":360,"height":740},is_mobile=True,has_touch=True)
    page.on('pageerror',lambda e:print(e))
    requests=[]
    page.on("request",lambda r:requests.append(r.url))
    page.set_default_timeout(4000)
    page.context.set_offline(True)
    page.route('https://checklist.test/',lambda route:route.fulfill(path='Umrah-Ki-Tayyari.html',content_type='text/html'))
    page.goto('https://checklist.test/')
    expect(page.locator('.consent')).to_contain_text('browser')
    assert page.evaluate("document.querySelector('.intro img').naturalWidth>0")
    page.fill('#name','Test')
    page.check('.consent input')
    page.click('.primary')
    page.locator('.row input').first.check()
    page.reload()
    expect(page.locator('.row input').first).to_be_checked()
    assert not page.locator('[aria-label="Private link"]').count()
    page.once('dialog',lambda d:d.accept())
    page.click('.danger')
    expect(page.locator('#name')).to_be_visible()
    assert all(u=='https://checklist.test/' or u.startswith('data:') for u in requests)
    print("Offline file passed")
