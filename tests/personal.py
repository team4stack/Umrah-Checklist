"""Browser checks for the offline build. Requires Chromium and Python Playwright."""
from playwright.sync_api import sync_playwright, expect
import shutil

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=shutil.which('chromium'))
    page = b.new_page(viewport={"width": 360, "height": 760}, is_mobile=True, has_touch=True)
    failures, requests = [], []
    page.on('pageerror', lambda error: failures.append(str(error)))
    page.on('request', lambda request: requests.append(request.url))
    page.set_default_timeout(5000)
    page.context.set_offline(True)
    page.route('https://checklist.test/', lambda route: route.fulfill(
        path='Umrah-Ki-Tayyari.html', content_type='text/html'))
    page.goto('https://checklist.test/')
    assert page.evaluate("document.querySelector('.intro img').naturalWidth > 0")
    page.fill('#name', 'Private')
    assert page.evaluate("localStorage.length") == 0
    page.reload()
    expect(page.locator('#name')).to_have_value('')
    page.fill('#name', 'Private')
    page.click('.primary')
    expect(page.locator('.wrap h1')).to_contain_text('Private')
    page.locator('.row input').first.check()
    page.locator('.naBtn').nth(1).click()
    page.click('.wrap > .extra summary')
    page.locator('.extra input').nth(1).fill('Not saved')
    assert sorted(page.evaluate('Object.keys(localStorage)')) == ['umrah.ticks.v2', 'umrah.updated.v1']
    assert page.evaluate("JSON.parse(localStorage.getItem('umrah.ticks.v2'))") == {
        'bag-01': 'done', 'bag-02': 'na'}
    page.reload()
    expect(page.locator('.wrap h1')).not_to_contain_text('Private')
    expect(page.locator('.row input').first).to_be_checked()
    expect(page.locator('.naBtn').nth(1)).to_have_attribute('aria-pressed', 'true')
    page.click('.guide > summary')
    topic = page.locator('.guide .topic').first
    topic.locator('summary').click()
    expect(topic).to_contain_text('100 Wh')
    expect(topic.locator('a')).to_have_count(4)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.click('header button')
    expect(topic).to_contain_text('پاور بینک')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.click('header button')
    page.click('.guide > summary')
    page.fill('input[type=search]', 'power bank')
    expect(page.locator('.row:visible')).to_have_count(2)
    expect(page.locator('.stage:visible')).to_have_count(2)
    expect(page.locator('.items .topic:visible')).to_have_count(2)
    page.once('dialog', lambda d: d.accept())
    page.click('.settings summary')
    page.click('.danger')
    expect(page.locator('#name')).to_have_value('')
    assert page.evaluate('localStorage.length') == 0
    page.evaluate("""localStorage.setItem('umrah.personal.v1',
        JSON.stringify({name:'Private',statuses:{'doc-01':'done'}}))""")
    page.reload()
    expect(page.locator('[data-item="bag-01"] input')).not_to_be_checked()
    page.click('[data-group="doc"] .head')
    expect(page.locator('[data-item="doc-01"] input')).to_be_checked()
    assert 'Private' not in page.evaluate('JSON.stringify(localStorage)')
    assert all(u == 'https://checklist.test/' or u.startswith('data:') for u in requests)
    assert not failures, failures
    print('Offline storage, migration, search and bilingual guidance passed')
