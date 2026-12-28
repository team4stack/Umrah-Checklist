"""Serve dist at /Umrah-Checklist/ on localhost or pass the Pages URL."""
from playwright.sync_api import sync_playwright, expect
import sys, shutil, json

url = sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8732/Umrah-Checklist/'
with sync_playwright() as p:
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
    def check_footer(page):
        expect(page.locator('footer .credit')).to_contain_text('Powered by Team4Stack')
        expect(page.locator('footer a')).to_have_attribute('href','https://www.team4stack.com/')
        expect(page.locator('.backup, input[type=file]')).to_have_count(0)

    check_footer(page)
    page.fill('#name','Private')
    page.click('.primary')
    first=page.locator('.row input').first
    expect(page.locator('.stage:visible')).to_have_count(5)
    expect(page.locator('.row:visible').first).to_have_attribute('data-item','bag-01')
    expect(page.locator('.naBtn').first).to_have_text('N/A')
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
    check_footer(page)
    page.locator('.views button').nth(1).click()
    expect(page.locator('.row:visible')).to_have_count(185)
    assert json.loads(page.evaluate("localStorage.getItem('umrah.ticks.v2')"))=={'bag-01':'done','bag-02':'na','ele-06':'done'}
    page.click('header button')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    check_footer(page)
    assert not errors,errors
    print('Passed offline reopen, shopping, date, filters and footer checks:',url)
