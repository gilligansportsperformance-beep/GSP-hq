// Performance HQ end-to-end tests — v1.34: the evaluation on OVR Jump (no force plate).
// Movement screen and speed & agility stay; the jumps are CMJ (3 trials), NCMJ (3 trials) with the CMJ ÷ NCMJ ratio,
// a depth jump (3 trials of height, RSI and contact time; the best-RSI trial counts) and the broad jump (best of 3).
// IMTP, single-leg IMTP, the drop jump and the force-plate metrics are gone; older force-plate evaluations keep everything.
// Run all suites with:  npm test   (see CLAUDE.md)
const { chromium, devices } = require('playwright');
const SP = process.env.OUT_DIR || '.', BASE = (process.env.BASE_URL || 'http://localhost:8080/');
const assert = (c, m) => { if (!c) throw new Error('ASSERT: ' + m); console.log('  ✓ ' + m); };
const near = (a, b, t = 1e-6) => Math.abs(a - b) <= t;
(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage();
  p.on('pageerror', e => errors.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const top = '.modal-wrap >> nth=-1';
  const submit = () => p.click(`${top} >> .modal-head button[type=submit]`);
  const st = (fn, a) => p.evaluate(fn, a);
  const fits = async () => (await st(() => document.documentElement.scrollWidth)) <= 391;
  const fill = async (k, vals) => { for (let i = 0; i < vals.length; i++) await p.fill(`.modal [data-tr=${k}][data-i="${i}"]`, String(vals[i])); };
  await p.goto(BASE); await p.waitForSelector('.modal'); await submit(); await p.waitForTimeout(400);
  const D = await st(() => {
    const dob = addDays(today(), -Math.round(16.4 * 365.25));
    const a = upsert('athletes', { firstName: 'Sam', lastName: 'Rivera', sex: 'M', dob, sport: 'Football', archived: false });
    S.settings.imtpBasis = 'gross';
    return { aid: a.id, d1: addDays(today(), -21), d2: today(), dOld: addDays(today(), -60), dFp: addDays(today(), -10) };
  });

  console.log('== The form');
  await p.goto(BASE + `#/athlete/${D.aid}/evaluation`); await p.waitForTimeout(300);
  const tab0 = await p.innerText('#view');
  assert(tab0.includes('No evaluation yet') && !tab0.includes('IMTP') && !tab0.includes('No profile yet'), 'an athlete with no evaluation sees “No evaluation yet”, not a request for IMTP results');
  await p.click('.top-actions [data-act=newEval]'); await p.waitForTimeout(300);
  const secs = await p.$$eval('.modal .eval-sec h4', hs => hs.map(h => h.textContent.trim()));
  assert(JSON.stringify(secs) === JSON.stringify(['1 · Movement screen', '2 · Speed & agility', '3 · Countermovement jump (CMJ) OVR Jump', '4 · Non-countermovement jump (NCMJ) OVR Jump', '5 · Depth jump OVR Jump', '6 · Broad jump']), `sections: ${secs.join(' / ')}`);
  const cnt = async sel => p.locator(`.modal ${sel}`).count();
  assert(await cnt('[data-tr=cmj]') === 3 && await cnt('[data-tr=sj]') === 3 && await cnt('[data-tr=djHeight]') === 3 && await cnt('[data-tr=djRsi]') === 3 && await cnt('[data-tr=djGct]') === 3 && await cnt('[data-tr=broad]') === 3, '3 trials each: CMJ, NCMJ, depth jump height, RSI and contact time, broad jump');
  assert(await cnt('[data-tr=sprint10yd]') === 2 && await cnt('[data-tr=fly10yd]') === 2 && await cnt('[data-tr=proAgility]') === 2 && await cnt('.ms-item') === 4, 'speed & agility (2 trials each) and the movement screen are unchanged');
  const formTxt = await p.innerText('.modal');
  assert(await cnt('[data-tr=imtpPF]') + await cnt('[data-tr=slImtpL]') + await cnt('[data-tr=cmjPF]') + await cnt('[data-tr=vj]') + await cnt('[data-one]') + await cnt('[data-ev-add]') + await cnt('details.group') === 0 && !/IMTP|Drop jump|Drop landing|force plate|Abalakov/i.test(formTxt), 'no IMTP, single-leg IMTP, drop jump, drop landing or force-plate metrics');
  assert((await p.innerText('.modal [data-ratio]')).includes('Enter CMJ and NCMJ trials'), 'the ratio line asks for both jumps');

  await p.fill(`${top} >> input[name=date]`, D.d1); await p.fill(`${top} >> input[name=bm]`, '165');
  await fill('sprint10yd', ['1.70', '1.66']);
  await fill('cmj', ['20', '20.4', '19.6']); await fill('sj', ['18', '18.2', '17.8']);
  await fill('djHeight', ['17', '18.5', '16']); await fill('djRsi', ['1.9', '2.2', '2.0']); await fill('djGct', ['230', '0.215', '0.22']);
  await fill('broad', ['96', '99.5', '98']);
  await p.click('.modal [data-ms=ohs][data-v="4"]');
  await p.waitForTimeout(150);
  const ratio = await p.innerText('.modal [data-ratio]');
  assert(ratio.includes('CMJ ÷ NCMJ ratio 1.11') && ratio.includes('In target') && ratio.includes('1.05–1.15'), `live CMJ ÷ NCMJ ratio with the target: “${ratio}”`);
  const avg = await p.$$eval('.modal [data-avg]', es => Object.fromEntries(es.map(e => [e.dataset.avg, e.textContent])));
  assert(avg.cmj === 'Avg 20.0' && avg.sj === 'Avg 18.0' && avg.broad === 'Best 99.5' && avg.djHeight === '18.5' && avg.djRsi === '2.20' && avg.djGct === '0.215', `averages, best broad jump, and the best-RSI depth jump trial (${JSON.stringify(avg)})`);
  assert((await p.innerText('.modal [data-dj]')).includes('Trial 2 has the best RSI'), 'says which depth jump trial counts');
  assert((await p.innerText('.modal .eval-sec >> nth=4')).includes('s or ms'), 'contact time takes seconds or milliseconds');
  assert(await fits(), 'the form fits the iPhone screen');
  await p.screenshot({ path: SP + '/v134-eval-form.png', fullPage: true });
  await p.fill('.modal [data-tr=djGct][data-i="2"]', '5000'); await submit(); await p.waitForTimeout(150);
  assert((await p.innerText(`${top} >> .form-error`)).includes('Depth jump contact time “5000”'), 'an impossible contact time is caught, named the way the form names it');
  await p.fill('.modal [data-tr=djGct][data-i="2"]', '0.22');
  await p.fill('.modal [data-tr=cmj][data-i="2"]', '70'); await submit(); await p.waitForTimeout(150);
  assert((await p.innerText(`${top} >> .form-error`)).includes('CMJ height “70”'), 'an impossible jump height is caught');
  await p.fill('.modal [data-tr=cmj][data-i="2"]', '19.6');
  await submit(); await p.waitForTimeout(600);
  assert(/#\/evalreport\//.test(p.url()), 'saving opens the report');
  const id1 = p.url().split('/').pop();
  const t1 = await st(id => { const t = getRec('tests', id); return { ...t, tm: testMetrics(t) }; }, id1);
  assert(t1.device === 'OVR Jump' && t1.evaluation === true && t1.date === D.d1, 'saved as an OVR Jump evaluation');
  assert(near(t1.m.cmj, 20 * 2.54) && near(t1.m.sj, 18 * 2.54) && near(t1.m.broad, 99.5 * 2.54) && t1.trials.cmj.length === 3 && t1.trials.broad.length === 3, 'CMJ and NCMJ averaged, broad jump best, every trial kept (inches → cm)');
  assert(near(t1.m.djHeight, 18.5 * 2.54) && t1.m.djRsi === 2.2 && t1.m.djGct === 0.215 && JSON.stringify(t1.trials.djGct) === '[0.23,0.215,0.22]', 'depth jump: height, RSI and contact time from the same (best-RSI) trial; 230 ms read as 0.230 s');
  assert(near(t1.tm.eur, 20 / 18, 1e-9) && t1.screen.ohs.score === 4 && t1.m.sprint10yd === 1.66, 'ratio, movement screen and speed saved');
  assert(await st(id => { const t = getRec('tests', id); return jumpMethod(t.device) === 'ft' && sameMethod('cmj', metricSeries(t.athleteId, 'cmj')).every(x => x.dev === 'OVR Jump'); }, id1), 'the jumps join the OVR Jump series');

  console.log('== The report');
  const rep = await p.innerText('#evalRepView');
  const titles = await p.$$eval('#evalRepView .r-h', hs => hs.map(h => h.textContent.trim()));
  assert(JSON.stringify(titles) === JSON.stringify(['Speed & agility', 'Countermovement jump (CMJ)', 'Non-countermovement jump (NCMJ)', 'Depth jump', 'Broad jump', 'Movement screen']), `report sections: ${titles.join(' / ')}`);
  const rowOf = async (sec, l) => p.$$eval('#evalRepView .r-sec', (ss, [sec, l]) => { const s = ss.find(x => x.querySelector('.r-h')?.textContent.trim() === sec); const tr = s && [...s.querySelectorAll('tr')].find(tr => tr.cells[0]?.childNodes[0]?.textContent.trim() === l); return tr ? tr.innerText.replace(/\s+/g, ' ') : ''; }, [sec, l]);
  const cmjRow = await rowOf('Countermovement jump (CMJ)', 'Jump height');
  assert(cmjRow.includes('20.0 in') && cmjRow.includes('OVR Jump: not graded'), `CMJ height shown, not graded on the force-plate standards (“${cmjRow}”)`);
  const ratioRow = await rowOf('Non-countermovement jump (NCMJ)', 'CMJ ÷ NCMJ ratio');
  assert(ratioRow.includes('1.11') && ratioRow.includes('In target') && ratioRow.includes('Target 1.05–1.15'), `the CMJ ÷ NCMJ ratio against the target (“${ratioRow}”)`);
  const dj = [await rowOf('Depth jump', 'Jump height'), await rowOf('Depth jump', 'RSI'), await rowOf('Depth jump', 'Ground contact time')];
  assert(dj[0].includes('18.5 in') && dj[1].includes('2.20') && dj[2].includes('0.215 s'), `depth jump height, RSI and contact time (${dj.join(' | ')})`);
  assert((await rowOf('Broad jump', 'Distance')).includes('99.5 in'), 'broad jump distance');
  assert(await p.locator('#evalRepView .r-kpi').count() === 0, 'no Poor/Average/Good/Elite counts when nothing has a level');
  assert(rep.includes('OVR Jump heights aren’t graded') && rep.includes('the depth jump is the trial with the best RSI') && !/IMTP|Drop jump|Drop landing|Abalakov/.test(rep), 'the note says how trials count and why heights aren’t graded; no force-plate sections');
  assert(!/Write with AI|Training priority|tendency/i.test(rep), 'still no AI text or conclusions');
  assert(await fits(), 'the report fits the iPhone screen');
  await p.screenshot({ path: SP + '/v134-eval-report.png', fullPage: true });

  console.log('== The Evaluation tab');
  await p.goto(BASE + `#/athlete/${D.aid}/evaluation`); await p.waitForTimeout(300);
  let tab = await p.innerText('#view');
  const tiles = await p.$$eval('#view [data-jt]', ts => ts.map(t => t.dataset.jt));
  assert(JSON.stringify(tiles) === JSON.stringify(['cmj', 'sj', 'eur', 'djRsi', 'djHeight', 'djGct', 'broad']), `Jumps card: CMJ, NCMJ, ratio, depth jump, broad jump (${tiles.join(', ')})`);
  assert((await p.innerText('#view [data-jt=eur]')).includes('In target') && (await p.innerText('#view [data-jt=cmj]')).includes('OVR Jump'), 'the ratio tile shows the target level; heights say OVR Jump');
  assert(!tab.includes('Force-plate profile') && !tab.includes('No profile yet') && tab.includes('CMJ ÷ NCMJ 1.11'), 'no force-plate profile card; the history line shows the ratio');
  assert(await fits(), 'the tab fits the iPhone screen');
  await p.screenshot({ path: SP + '/v134-eval-tab.png', fullPage: true });

  console.log('== RSI from height ÷ contact time, a re-evaluation');
  await p.click('.top-actions [data-act=newEval]'); await p.waitForTimeout(300);
  await fill('cmj', ['21', '21.4', '21.2']); await fill('sj', ['20', '20.2']);
  await fill('djHeight', ['16', '18']); await fill('djGct', ['0.20', '0.25']);
  await p.waitForTimeout(100);
  assert((await p.innerText('.modal [data-ratio]')).includes('CMJ ÷ NCMJ ratio 1.05'), 'ratio from 3 CMJ and 2 NCMJ trials');
  assert((await p.innerText('.modal [data-dj]')).includes('Trial 1'), 'with no RSI typed, the trial with the best height ÷ contact time counts');
  await submit(); await p.waitForTimeout(600);
  const id2 = p.url().split('/').pop();
  const t2 = await st(id => { const t = getRec('tests', id); return { ...t, tm: testMetrics(t) }; }, id2);
  assert(near(t2.m.djHeight, 16 * 2.54) && t2.m.djGct === 0.2 && t2.m.djRsi === undefined && near(t2.tm.djRsi, 0.4064 / 0.2, 1e-9), 'trial 1 (16 in, 0.200 s) saved; RSI calculated, not stored');
  assert((await p.innerText('#evalRepView')).includes('Re-evaluation'), 'the second one is a re-evaluation');
  await p.goto(BASE + `#/athlete/${D.aid}/evaluation`); await p.waitForTimeout(300);
  const cmjTile = await p.innerText('#view [data-jt=cmj]');
  assert(cmjTile.includes('21.2') && cmjTile.includes('%'), `the CMJ tile shows the latest result and the change from the last one (“${cmjTile.replace(/\s+/g, ' ')}”)`);

  console.log('== Same day: joins its own OVR Jump evaluation, never a force-plate test');
  const before = await st(({ aid, d }) => testsFor(aid).filter(t => t.date === d).length, { aid: D.aid, d: D.d1 });
  await p.click('.top-actions [data-act=newEval]'); await p.waitForTimeout(300);
  await p.fill(`${top} >> input[name=date]`, D.d1); await fill('proAgility', ['4.7', '4.6']);
  await submit(); await p.waitForTimeout(500);
  const sameDay = await st(({ aid, d, id }) => ({ n: testsFor(aid).filter(t => t.date === d).length, t: getRec('tests', id) }), { aid: D.aid, d: D.d1, id: id1 });
  assert(sameDay.n === before && sameDay.t.m.proAgility === 4.6 && near(sameDay.t.m.cmj, 20 * 2.54), 'a second evaluation that day adds to the first');
  const fpId = await st(({ aid, d }) => upsert('tests', { athleteId: aid, date: d, sides: {}, isoType: 'IMTP', m: { cmj: 45, cmjPF: 1800 }, notes: '' }).id, { aid: D.aid, d: D.dFp });
  await p.goto(BASE + `#/athlete/${D.aid}/evaluation`); await p.waitForTimeout(300);
  await p.click('.top-actions [data-act=newEval]'); await p.waitForTimeout(300);
  await p.fill(`${top} >> input[name=date]`, D.dFp); await fill('cmj', ['19', '19']);
  await submit(); await p.waitForTimeout(500);
  const fp = await st(({ aid, d, fpId }) => ({ n: testsFor(aid).filter(t => t.date === d).length, fp: getRec('tests', fpId) }), { aid: D.aid, d: D.dFp, fpId });
  assert(fp.n === 2 && fp.fp.m.cmj === 45 && !fp.fp.device && !fp.fp.evaluation, 'a force-plate test that day is left alone; the evaluation is its own test');

  console.log('== An older force-plate evaluation keeps everything');
  const oldId = await st(({ aid, d }) => upsert('tests', { athleteId: aid, date: d, evaluation: true, isoType: 'IMTP', sides: {}, bodyMassKg: 75, notes: 'Evaluation',
    m: { cmj: 48, sj: 43, cmjPF: 1900, imtpPF: 2600, rsiMod: 0.45, vj: 55, slImtpL: 1300, slImtpR: 1200, djRsi: 1.8, dlPlf: 2100, sprint10yd: 1.72 },
    trials: { cmj: [47, 48, 49], imtpPF: [2550, 2650], slImtpL: [1300] }, screen: { ohs: { score: 3, notes: 'Heels rise' } } }).id, { aid: D.aid, d: D.dOld });
  await p.goto(BASE + `#/athlete/${D.aid}/evaluation`); await p.waitForTimeout(300);
  tab = await p.innerText('#view');
  assert(tab.includes('Force-plate profile') && tab.includes('DSI'), 'the force-plate profile still shows for athletes with force-plate evaluations');
  await p.click(`#view .list [data-act=newEval][data-id="${oldId}"]`); await p.waitForTimeout(300);
  assert(await p.locator('.modal .ev-fp').count() === 1 && (await p.innerText('.modal .ev-fp')).includes('force plate') && await p.locator('.modal .eval-sec .badge').count() === 0, 'editing it says it was done on the force plate (no OVR Jump badges)');
  assert(near(+(await p.inputValue('.modal [data-tr=cmj][data-i="0"]')), 47 / 2.54, 0.06) && +(await p.inputValue('.modal [data-tr=djRsi][data-i="0"]')) === 1.8, 'its CMJ trials and drop jump RSI show in the form');
  await p.click('.modal [data-ms=ohs][data-v="4"]'); await submit(); await p.waitForTimeout(500);
  const old = await st(id => getRec('tests', id), oldId);
  assert(old.device === undefined && old.m.imtpPF === 2600 && old.m.cmjPF === 1900 && old.m.rsiMod === 0.45 && old.m.vj === 55 && old.m.slImtpL === 1300 && old.m.dlPlf === 2100 && old.trials.imtpPF.length === 2 && old.trials.slImtpL.length === 1, 'saving keeps the device and every result the form doesn’t show');
  assert(near(old.m.cmj, 48, 0.01) && old.m.djRsi === 1.8 && old.screen.ohs.score === 4 && old.screen.ohs.notes === 'Heels rise', 'and the ones it shows (only the score changed)');
  await p.goto(BASE + `#/evalreport/${oldId}`); await p.waitForTimeout(300);
  const oldRep = await p.innerText('#evalRepView');
  const oldTitles = await p.$$eval('#evalRepView .r-h', hs => hs.map(h => h.textContent.trim()));
  assert(['Countermovement jump', 'Abalakov jump (arm swing)', 'Squat jump', 'Isometric mid-thigh pull', 'Single-leg IMTP', 'Drop jump', 'Drop landing'].every(x => oldTitles.includes(x)), `its report keeps the force-plate sections (${oldTitles.join(' / ')})`);
  const oldCmj = await rowOf('Countermovement jump', 'CMJ height');
  assert(/Average|Good|Elite|Poor/.test(oldCmj) && !oldCmj.includes('not graded') && await p.locator('#evalRepView .r-kpi').count() === 4 && oldRep.includes('force-plate trials are averaged'), `force-plate heights are still graded, with the level counts (“${oldCmj}”)`);

  console.log('== Metric units');
  await st(() => { S.settings.units = 'metric'; persist(); });
  await p.goto(BASE + `#/athlete/${D.aid}/evaluation`); await p.waitForTimeout(300);
  await p.click('.top-actions [data-act=newEval]'); await p.waitForTimeout(300);
  const units = await p.$$eval('.modal .eval-trials .et-label', ls => ls.map(l => l.textContent.trim()));
  assert(units.includes('Jump height cm') && units.includes('Distance cm') && units.includes('Ground contact time s or ms'), `metric labels (${units.slice(3).join(' | ')})`);
  await p.click(`${top} >> .modal-head [data-close]`); await p.waitForTimeout(150);
  await st(() => { S.settings.units = 'imperial'; persist(); });

  console.log('== A long name in a form title');
  const ln = await st(() => upsert('athletes', { firstName: 'Christopher-Alexander-Maximilian', lastName: 'Montgomery', sex: 'M', archived: false }).id);
  await p.goto(BASE + `#/athlete/${ln}/evaluation`); await p.waitForTimeout(300);
  await p.click('.top-actions [data-act=newEval]'); await p.waitForTimeout(400);
  const hd = await st(() => { const h = document.querySelector('.modal-wrap:last-of-type .modal-head'); const t = h.querySelector('h2'), c = h.firstElementChild.getBoundingClientRect(), sv = h.querySelector('button[type=submit]').getBoundingClientRect(), r = t.getBoundingClientRect(); return { ok: r.left >= c.right - 1 && r.right <= sv.left + 1 && sv.right <= innerWidth, cut: t.scrollWidth > t.clientWidth }; });
  assert(hd.ok && hd.cut && await fits(), 'a long name in the title is cut short with “…” and leaves Cancel and Save clear');
  await p.click(`${top} >> .modal-head [data-close]`); await p.waitForTimeout(150);

  console.log('== Desktop');
  const dctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const dp = await dctx.newPage();
  dp.on('pageerror', e => errors.push(e.message));
  dp.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await dp.goto(BASE); await dp.waitForSelector('.modal'); await dp.click('.modal-wrap >> nth=-1 >> .modal-head button[type=submit]'); await dp.waitForTimeout(300);
  const da = await dp.evaluate(() => upsert('athletes', { firstName: 'Dee', lastName: 'Park', sex: 'F', dob: addDays(today(), -Math.round(15.2 * 365.25)), archived: false }).id);
  await dp.goto(BASE + `#/athlete/${da}/evaluation`); await dp.waitForTimeout(300);
  await dp.click('.top-actions [data-act=newEval]'); await dp.waitForTimeout(300);
  for (const [k, v] of [['cmj', '15'], ['sj', '14'], ['djRsi', '1.6'], ['djGct', '0.24'], ['broad', '84']]) await dp.fill(`.modal [data-tr=${k}][data-i="0"]`, v);
  await dp.waitForTimeout(100);
  const over = await dp.$$eval('.modal .et-avg', es => es.filter(e => e.scrollWidth > e.clientWidth + 1).length);
  assert(over === 0 && (await dp.innerText('.modal [data-ratio]')).includes('1.07'), 'desktop: the result column fits and the ratio shows');
  await dp.screenshot({ path: SP + '/v134-eval-form-desktop.png', fullPage: true });

  await browser.close();
  console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'ALL PASSED, NO CONSOLE ERRORS');
})().catch(e => { console.error(e.message); process.exit(1); });
