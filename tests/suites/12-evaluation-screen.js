// Performance HQ end-to-end tests — evaluation: movement screen, speed & agility (MPH), the OVR Jump jumps (v1.34), editing, age bands
// Run all suites with:  npm test   (see CLAUDE.md)
const { chromium, devices } = require('playwright');
const SP = process.env.OUT_DIR || '.', BASE = (process.env.BASE_URL || 'http://localhost:8080/');
const assert = (c, m) => { if (!c) throw new Error('ASSERT: ' + m); console.log('  ✓ ' + m); };
const near = (a, b, t = 0.05) => Math.abs(a - b) <= t;
(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage();
  p.on('pageerror', e => errors.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const submit = () => p.click('.modal-wrap >> nth=-1 >> .modal-head button[type=submit]');
  const st = (fn, a) => p.evaluate(fn, a);
  const fits = async () => (await st(() => document.documentElement.scrollWidth)) <= 391;
  await p.goto(BASE); await p.waitForSelector('.modal'); await p.check('input[name=demo]'); await submit(); await p.waitForTimeout(700);
  const aid = await st(() => S.athletes.find(a => a.firstName === 'Maya').id);

  console.log('== Evaluation form');
  await p.goto(BASE + `#/athlete/${aid}/evaluation`); await p.waitForTimeout(300);
  await p.click('.top-actions [data-act=newEval]'); await p.waitForTimeout(300);
  assert(await p.locator('.modal [data-one]').count() === 0 && await p.locator('.modal [data-ev-add]').count() === 0, 'no force-plate metrics or “+ Add metric” (v1.34: the evaluation is on OVR Jump)');
  assert(await p.locator('.modal [data-tr=slImtpL]').count() === 0 && await p.locator('.modal [data-tr^=calfIso]').count() === 0 && await p.locator('.modal [data-tr=fly10yd10]').count() === 0, 'no single-leg IMTP, calf push or 10 yd build + 10 yd fly');
  assert(await p.locator('.modal .ms-item').count() === 4 && (await p.innerText('.modal .ms-list')).includes('FRC CARs series'), 'movement screen: overhead squat, lateral lunge, forward lunge with PVC, FRC CARs');
  assert((await p.innerText('.modal .eval-sec >> nth=0')).startsWith('1 · Movement screen') && (await p.innerText('.modal .eval-sec >> nth=1')).startsWith('2 · Speed & agility'), 'movement screen first, then speed & agility');
  assert(await p.locator('.modal [data-tr=sprint10yd]').count() === 2 && await p.locator('.modal [data-tr=fly10yd]').count() === 2 && await p.locator('.modal [data-tr=proAgility]').count() === 2, '0–10 yd, 5 yd build + 10 yd fly and pro agility: 2 trials each');
  const fill = async (k, vals) => { for (let i = 0; i < vals.length; i++) await p.fill(`.modal [data-tr=${k}][data-i="${i}"]`, String(vals[i])); };
  await fill('sprint10yd', ['12.546', '1.65']); await fill('fly10yd', ['1.47', '13.725']); await fill('proAgility', ['45', '4.88']);
  await p.waitForTimeout(100);
  const sp = await p.innerText('.modal [data-avg=sprint10yd]');
  assert(sp.includes('Best 1.63 s') && sp.includes('12.5 mph'), `MPH from the timer converted, fastest trial kept: “${sp}”`);
  await submit(); await p.waitForTimeout(150);
  assert((await p.innerText('.modal-wrap >> nth=-1 >> .form-error')).includes('Pro agility'), 'impossible times are caught');
  await p.fill('.modal [data-tr=proAgility][data-i="0"]', '4.95');
  await fill('cmj', [15, 15.5, 16]); await fill('sj', [14, 14.5]); await fill('broad', [80, 82]);
  await p.click('.modal [data-ms=ohs][data-v="4"]'); await p.fill('.modal [data-msn=ohs]', 'Heels rise at depth');
  await p.click('.modal [data-ms=latLunge][data-v="3"]'); await p.click('.modal [data-ms=fwdLunge][data-v="5"]'); await p.fill('.modal [data-msn=cars]', 'Limited hip IR on left');
  await p.waitForTimeout(150);
  assert((await p.innerText('.modal #msTotal')).includes('12') && (await p.innerText('.modal #msTotal')).includes('3 of 4 scored'), 'movement score totals the scored items');
  assert((await p.innerText('.modal [data-ratio]')).includes('CMJ ÷ NCMJ ratio 1.09'), 'CMJ ÷ NCMJ ratio calculated live');
  assert(await fits(), 'evaluation form fits the iPhone screen');
  await p.screenshot({ path: SP + '/v18-eval-form.png', fullPage: true });
  await submit(); await p.waitForTimeout(500);
  assert(/#\/evalreport\//.test(p.url()) && /Initial Evaluation|Re-evaluation/.test(await p.innerText('#evalRepView')), 'saving a new evaluation opens its report');
  await p.goto(BASE + `#/athlete/${aid}/evaluation`); await p.waitForTimeout(300);
  const t = await st(id => { const t = testsFor(id).filter(x => x.evaluation).pop(); return { id: t.id, m: t.m, tm: testMetrics(t), trials: t.trials, screen: t.screen, device: t.device }; }, aid);
  assert(t.device === 'OVR Jump' && t.trials.sj.length === 2 && t.m.broad === 82 * 2.54 && t.m.calfIsoL === undefined && t.m.slImtpL === undefined, 'saved on OVR Jump: every trial, best broad jump');
  assert(t.screen.ohs.score === 4 && t.screen.ohs.notes === 'Heels rise at depth' && t.screen.fwdLunge.score === 5 && t.screen.cars.notes === 'Limited hip IR on left' && t.screen.cars.score === undefined, 'movement scores and notes saved');
  assert(t.m.sprint10yd === 1.63 && JSON.stringify(t.trials.sprint10yd) === '[1.63,1.65]' && t.m.fly10yd === 1.47 && t.trials.fly10yd[1] === 1.49 && t.m.proAgility === 4.88 && near(t.tm.vmax, 9.144 / 1.47, 1e-9), 'speed tests saved: fastest of 2 trials, MPH converted to seconds, max velocity calculated');

  console.log('== Evaluation tab');
  const ev = await p.innerText('#view');
  assert(ev.includes('Jumps') && ev.includes('CMJ ÷ NCMJ') && ev.includes('Broad jump') && !ev.includes('Isometric calf push'), 'jumps card with the CMJ ÷ NCMJ ratio and the broad jump');
  assert(await p.locator('#view .eh-row a[href^="#/evalreport/"]').count() >= 1, 'each evaluation in the history has a Report button');
  assert(ev.includes('Movement screen') && ev.includes('12/ 15') && ev.includes('Heels rise at depth') && ev.includes('4 / 5'), 'movement screen card with scores and notes');
  assert(ev.indexOf('Movement screen') < ev.indexOf('Speed & agility') && ev.indexOf('Speed & agility') < ev.indexOf('Jumps') && ev.includes('0–10 yd') && ev.includes('12.5 mph'), 'Evaluation tab: movement screen at the top, then speed & agility, then jumps');
  assert(await fits(), 'evaluation tab fits the iPhone screen');
  await p.screenshot({ path: SP + '/v18-eval-tab.png', fullPage: true });

  console.log('== Editing');
  await p.click(`#view .list [data-act=newEval][data-id="${t.id}"]`); await p.waitForTimeout(300);
  assert((await p.inputValue('.modal [data-tr=cmj][data-i="0"]')) === '15' && await p.locator('.modal [data-ms=ohs][data-v="4"].on').count() === 1 && (await p.inputValue('.modal [data-msn=ohs]')) === 'Heels rise at depth', 'tapping an evaluation reopens it filled in');
  await p.click('.modal [data-ms=ohs][data-v="5"]'); await submit(); await p.waitForTimeout(400);
  const after = await st(({ aid, id }) => ({ n: testsFor(aid).filter(x => x.id === id).length, total: testsFor(aid).length, s: getRec('tests', id).screen.ohs, dev: getRec('tests', id).device }), { aid, id: t.id });
  assert(after.n === 1 && after.s.score === 5 && after.s.notes === 'Heels rise at depth' && after.dev === 'OVR Jump', 'editing updates the same evaluation');

  console.log('== Age bands');
  const bands = await st(() => [11, 12, 13, 14, 15, 18, 19, 28, 29, 30].map(ageGroupOf));
  assert(JSON.stringify(bands) === JSON.stringify(['u12', '12', '12', '14', '14', '18', '18', '28', '28', '30']), 'age bands 12–13, 14–15 … 28–29 (plus 11 & under, 30+)');
  await p.goto(BASE + '#/leaderboard'); await p.waitForTimeout(250);
  const opts = await p.$$eval('select[name=age] option', os => os.map(o => o.textContent));
  assert(opts.includes('12–13') && opts.includes('28–29') && opts.includes('30+'), 'leaderboard and percentiles use the same bands');

  console.log('== Validation');
  const cl = await st(() => normalizeState({ tests: [{ id: 't1', athleteId: 'a', date: '2026-01-01', m: {}, screen: { ohs: { score: 9, notes: 123 }, cars: { score: 3, notes: 'ok' }, evil: { score: 1 } } }], settings: { evalExtra: ['propImp', 'bad key!'] } }));
  assert(JSON.stringify(cl.tests[0].screen) === JSON.stringify({ ohs: { notes: '123' }, cars: { score: 3, notes: 'ok' } }) && JSON.stringify(cl.settings.evalExtra) === '["propImp"]', 'movement screen and remembered metrics validated on load/import');

  await browser.close();
  console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'ALL PASSED, NO CONSOLE ERRORS');
})().catch(e => { console.error(e.message); process.exit(1); });
