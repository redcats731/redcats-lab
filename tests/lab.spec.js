const { test, expect } = require('@playwright/test');

for (const [name,width,height] of [['pc',1440,900],['tablet',768,1024],['phone',390,844],['small',320,640]]) {
  test(name, async ({page}) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('requestfailed', r => errors.push(r.url()));
    page.on('response', r => { if (!r.ok()) errors.push(r.url()); });
    await page.setViewportSize({width,height});
    await page.goto('./');
    const el = id => page.locator('#'+id);
    const click = id => el(id).click();
    await expect(page.locator('h1')).toHaveText('RedCats Lab');
    await expect(page.locator('.cards')).toHaveCSS('display','grid');
    expect(await page.evaluate(()=>Array.from(document.images).every(i=>i.naturalWidth>0))).toBe(true);
    await expect(el('number')).toHaveText('0');
    for (const mode of ['dark','light','dark']) {
      if (mode === 'light' || await el('light').getAttribute('aria-pressed') === 'true') {
        await click(mode);
        await expect(el(mode)).toHaveAttribute('aria-pressed','true');
        await page.reload();
      }
      await expect(page.locator('html')).toHaveAttribute('data-theme',mode);
      expect(await page.evaluate(()=>Array.from(document.querySelectorAll('html,body,article,h3,p,button,output')).filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.outerHTML.slice(0,60)))).toEqual([]);
      await page.mouse.move(0,0);
      await page.screenshot({path:'test-results/'+name+'-'+mode+'.png',fullPage:true,animations:'disabled'});
    }
    for (let i=0;i<6;i++) {
      await page.evaluate(n=>{ Math.random=()=>n/6; },i);
      await click('draw');
      await expect(el('luck')).toHaveText(['大吉','中吉','小吉','吉','末吉','凶'][i]);
      await expect(el('message')).not.toHaveText('今日の運勢を占ってみましょう');
    }
    for (const [id,n] of [['plus',1],['minus',0],['minus',-1]]) {
      await click(id);
      await expect(el('number')).toHaveText(String(n));
    }
    await page.reload();
    await expect(el('number')).toHaveText('-1');
    await click('reset');
    await expect(el('number')).toHaveText('0');
    expect(errors).toEqual([]);
  });
}
