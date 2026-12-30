"""FUTURA browser regression test. Run with Playwright and Edge, without a real student account."""
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
def serve(route):
    url = urlparse(route.request.url)
    file = ROOT / url.path.lstrip('/')
    if url.hostname == 'futura-study.vercel.app' and file.is_file() and file.suffix in ['.js','.css','.html','.png','.svg','.webmanifest','.jpg']:
        route.fulfill(path=str(file))
    elif url.hostname == 'www.gstatic.com' and file.name.startswith('firebase-'):
        modules = {'firebase-app.js':'export function initializeApp(){}',
                   'firebase-auth.js':'export function getAuth(){return {}};export function onAuthStateChanged(a,cb){cb(null)}',
                   'firebase-firestore.js':'export function getFirestore(){}'}
        route.fulfill(body=modules[file.name],content_type='application/javascript',headers={'Access-Control-Allow-Origin':'*'})
    else:
        route.abort()

def check(browser,lang):
    t = browser.new_page(viewport={'width':375,'height':812},is_mobile=True,has_touch=True,service_workers='block')
    t.set_default_timeout(4000)
    t.route('**/*',serve)
    errors = []
    t.on('pageerror',lambda e: errors.append(str(e)))
    url='https://futura-study.vercel.app/parallelme-journey.html?lang='+lang
    t.goto(url)
    f=t.locator
    click=lambda sel:f(sel).first.click()
    f('#pm-guest-enter').wait_for()
    assert not f('#pm-admin-login-btn').is_visible()
    click('#pm-guest-enter')
    assert not f('#pm-admin-login-btn').is_visible() and not f('#pm-admin-bar').count()
    for i,options in enumerate([[0,2],[0,1],[0,3],[0,1],[0],[0],[0],[0],[4],[0,1]]):
        for j in options:
            f('#qchoices button').nth(j).click()
        if i==7:f('#pm-year-budget').fill('15300')
        if i==9:
            f('#pm-bagrut').fill('90')
            f('#pm-psych').fill('460')
        click('#qnext')
    click('#sumConfirmBtn')
    cards=f('#majorCards .major')
    print(lang,'first',cards.first.get_attribute('data-major-id'),cards.count(),errors,flush=True)
    assert cards.count()==26 and cards.first.get_attribute('data-major-id')=='cs'
    assert not f('.pm-rec-meter').count()
    for cat,major in [('tech','electrical'),('health','psych'),('biz','econ')]:
        click('[data-cat='+cat+']')
        assert f('[data-major-id='+major+']').is_visible()
    click('[data-cat=all]')
    for m in ['electrical','medicine']:click('[data-major-id='+m+']')
    click('#toDoors')
    click('#doors [data-t=toCompare]')
    click('#compare .pm-adm-cta-btn')
    assert not f('#compare .pm-ai-server-btn:visible').count()
    assert [f('#pm-adm-'+k).input_value() for k in ['bagrut','psycho','budget']]==['90','460','15300']
    assert f('#pm-admission-modal a[href*="tau.ac.il"]').count()==1
    assert f('#pm-admission-modal a[href*="huji.ac.il"]').count()==1
    assert not any(x in f('#pm-admission-modal').inner_text() for x in ['סיכוי גבוה','High chance','احتمال مرتفع','מכללה'])
    f('#pm-adm-cost').fill('18000')
    f('#pm-adm-grants').fill('3000')
    result=f('#pm-adm-results').inner_text()
    assert '15,000' in result and '300' in result, result
    assert f('#pm-admission-modal a[href*="bgu.ac.il"]').count()==1
    assert f('#pm-admission-modal a[href*="technion.ac.il"]').count()==1
    print(lang,result,flush=True)
    click('#pm-adm-close')
    click('#pm-account-logout')
    f('#pm-guest-enter').wait_for()
    assert not f('#compare').is_visible()
    t.goto(url+'&admin=1')
    click('#pm-admin-login-btn')
    assert not f('#pm-account-email').is_visible() and f('#pm-account-password').is_visible()
    assert not errors, errors
    t.close()

if __name__=='__main__':
    with sync_playwright() as p:
        browser=p.chromium.launch(channel='msedge',headless=True)
        for lang in ('he','ar','en'):check(browser,lang)
        browser.close()
