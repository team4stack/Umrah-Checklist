"""Serve dist at /Umrah-Checklist/ on localhost or pass the Pages URL."""
from playwright.sync_api import sync_playwright, expect
from pathlib import Path
from tempfile import TemporaryDirectory
import sys, shutil, json

url = sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8732/Umrah-Checklist/'
with TemporaryDirectory() as directory, sync_playwright() as p:
    browser = p.chromium.launch(executable_path=shutil.which('chromium'))
    device = dict(viewport={'width':360, 'height':800},is_mobile=True,has_touch=True)
    ctx=browser.new_context(**device)
    page=ctx.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(9000)
    page.goto(url)
    expect(page.locator('.connection')).to_contain_text('Offline bhi tayyar',timeout=18000)
    page.wait_for_function('navigator.serviceWorker.controller !== null')
    assert page.evaluate('document.querySelector(".intro img").naturalWidth>0')
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    page.screenshot(path='/tmp/pwa-home.png',full_page=True)
    page.fill('#name','Private')
    page.click('.primary')
    first=page.locator('.row input').first
    first.check()
    page.locator('.naBtn').nth(1).click()
    timestamp=page.locator('time').get_attribute('datetime')
    page.screenshot(path='/tmp/pwa-list.png')
    page.click('.shop')
    expect(page.locator('.row:visible').filter(has_text='Original passport')).to_have_count(0)
    page.fill('input[type=search]','Power bank')
    expect(page.locator('.row:visible')).to_have_count(1)
    page.locator('.row:visible input').first.check()
    expect(page.locator('.row:visible')).to_have_count(0)
    assert page.locator('time').get_attribute('datetime')>=timestamp
    ctx.set_offline(True)
    page.close()
    page=ctx.new_page()
    page.goto(url)
    expect(page.locator('.row input').first).to_be_checked()
    expect(page.locator('.naBtn').nth(1)).to_have_attribute('aria-pressed','true')
    expect(page.locator('.connection')).to_contain_text('Offline')
    with page.expect_download() as d:
        page.locator('.backup button').first.click()
    backup=Path(directory)/'copy.json'
    d.value.save_as(backup)
    raw=backup.read_text()
    assert 'Private' not in raw
    assert json.loads(raw)['statuses']=={'doc-01':'done','doc-02':'na','ele-06':'done'}
    other=browser.new_page(**device)
    other.goto(url)
    other.on('dialog', lambda dialog:dialog.accept())
    other.set_input_files('.backup input',backup)
    expect(other.locator('.row input').first).to_be_checked()
    expect(other.locator('.naBtn').nth(1)).to_have_attribute('aria-pressed','true')
    other.set_input_files('.backup input',dict(name='broken.json',mimeType='application/json',buffer=b'{}'))
    expect(other.locator('.backup [role=alert]')).to_be_visible()
    expect(other.locator('.row input').first).to_be_checked()
    other.click('header button')
    assert other.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    print('Passed offline reopen, shopping, date, transfer and invalid backup checks:',url)
