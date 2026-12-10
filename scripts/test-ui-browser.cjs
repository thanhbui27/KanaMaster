/* eslint-disable @typescript-eslint/no-require-imports -- Optional standalone browser regression runner. */
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const base = process.env.MINNA_TEST_URL || 'http://127.0.0.1:3000';
const out = path.join(__dirname, '../.cache/ui-qa');
const routes = ['/', '/learn', '/learn/hiragana-1', '/practice', '/review', '/progress',
  '/practice/recognition', '/practice/typing', '/practice/speed', '/practice/handwriting',
  '/practice/handwriting/diagnostics', '/kanji', '/minna', '/minna/1', '/minna/39',
  '/minna/n5', '/minna/notes', '/repeat', '/test/hiragana/character',
  '/test/katakana/word', '/test/hiragana/phrase', '/test/katakana/review'];
fs.mkdirSync(out, { recursive: true });

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, serviceWorkers: 'block' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    for (const width of process.env.UI_INTERACTIONS_ONLY ? [] : [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        const response = await page.goto(base + route);
        assert.equal(response.status(), 200, route);
        await page.locator('h1').first().waitFor();
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${route} overflows at ${width}px`);
        if ([1440, 390].includes(width)) await page.screenshot({ path: path.join(out, `${width}-${route.replaceAll('/', '_') || 'home'}.png`), caret: 'initial' });
      }
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base + '/');
    const more = page.getByRole('button', { name: 'Thêm', exact: true });
    await more.click();
    const dialog = page.getByRole('dialog');
    await dialog.waitFor();
    assert(await dialog.getByRole('button', { name: 'Đóng menu' }).evaluate(el => el === document.activeElement));
    await dialog.locator('nav a').last().focus();
    await page.keyboard.press('Tab');
    assert(await dialog.getByRole('button', { name: 'Đóng menu' }).evaluate(el => el === document.activeElement), 'Focus stays in the menu');
    await page.keyboard.press('Escape');
    assert(await more.evaluate(el => el === document.activeElement), 'Focus returns to the menu trigger');
    await more.click();
    await dialog.getByRole('link', { name: 'Tổng hợp N5', exact: true }).click();
    await page.getByRole('heading', { name: 'Tổng hợp kiến thức N5' }).waitFor();
    assert.equal(await page.locator('dialog[open]').count(), 0);
    assert((await page.locator('.ui-breadcrumb').innerText()).includes('Tổng hợp N5'));

    await page.goto(base + '/learn');
    await page.getByRole('button', { name: 'カ Katakana', exact: true }).click();
    assert.equal(await page.getByRole('button', { name: 'カ Katakana', exact: true }).getAttribute('aria-pressed'), 'true');
    assert((await page.locator('.full-lesson-card').first().innerText()).includes('ア'));
    await page.goto(base + '/practice/typing');
    const answer = page.getByLabel('Cách đọc Kana');
    await answer.fill('ki');
    await page.getByRole('button', { name: 'Kiểm tra', exact: true }).click();
    assert((await page.getByRole('status').innerText()).includes('Chính xác'));
    assert(await page.getByRole('button', { name: 'Tiếp theo' }).evaluate(el => el === document.activeElement));
    await page.getByRole('button', { name: 'Tiếp theo' }).click();
    assert(await answer.evaluate(el => el === document.activeElement));

    await page.goto(base + '/learn/hiragana-1');
    await page.getByRole('button', { name: 'A', exact: true }).click();
    assert(await page.getByRole('button', { name: 'Tiếp theo' }).evaluate(el => el === document.activeElement));
    await page.getByRole('button', { name: 'Tiếp theo' }).click();
    assert(await page.locator('.lesson-answer-grid button').first().evaluate(el => el === document.activeElement));
    await page.goto(base + '/practice/speed');
    await page.getByRole('button', { name: 'Bắt đầu', exact: true }).click();
    await page.locator('.answer-grid button').first().click();
    await page.getByRole('button', { name: 'カ Katakana', exact: true }).click();
    await page.getByRole('button', { name: 'Bắt đầu', exact: true }).waitFor();
    assert.equal(await page.locator('.timer-chip').innerText(), '30s');

    await page.goto(base + '/test/hiragana/character');
    await page.getByRole('combobox', { name: /Đếm thời gian/ }).selectOption('off');
    await page.getByRole('button', { name: 'Bỏ chọn', exact: true }).click();
    assert(await page.getByRole('button', { name: 'Bắt đầu kiểm tra Hiragana' }).isDisabled());
    await page.getByRole('button', { name: 'Chọn tất cả', exact: true }).click();
    await page.getByRole('button', { name: 'Bắt đầu kiểm tra Hiragana' }).click();
    const testAnswer = page.getByLabel('Cách đọc Romaji');
    await testAnswer.fill('wrong');
    await page.getByRole('button', { name: 'Kiểm tra', exact: true }).click();
    assert(await page.getByRole('button', { name: 'Tiếp theo' }).evaluate(el => el === document.activeElement));
    await page.getByRole('button', { name: 'Tiếp theo' }).click();
    assert(await testAnswer.evaluate(el => el === document.activeElement));

    console.log('PASS: mobile menu, alphabet selection and quiz focus.');
    await page.goto(base + '/practice/handwriting');
    const canvas = page.locator('canvas');
    const box = await canvas.boundingBox();
    await page.mouse.move(box.x + 40, box.y + 40);
    await page.mouse.down();
    await page.mouse.move(box.x + 140, box.y + 120, { steps: 12 });
    await page.mouse.up();
    assert(await page.getByRole('button', { name: 'Hoàn tác nét vừa viết' }).isEnabled());
    await page.getByRole('button', { name: 'Hoàn tác nét vừa viết' }).click();
    await page.getByRole('button', { name: 'Khôi phục nét viết' }).click();
    await page.getByRole('button', { name: 'Kiểm tra nét viết', exact: true }).click();
    await page.locator('.writing-result').waitFor();
    assert.equal(await page.locator('.writing-side-panel').evaluate(el => getComputedStyle(el).position), 'static');
    await page.getByRole('button', { name: 'Thử lại', exact: true }).click();
    assert.equal(await page.locator('.writing-result').count(), 0);

    console.log('PASS: handwriting controls and inline feedback.');
    await page.goto(base + '/repeat');
    await page.getByRole('button', { name: 'Tạo lịch', exact: true }).click();
    const start = await page.getByLabel('Từ ngày', { exact: true }).inputValue();
    await page.getByLabel('Đến ngày', { exact: true }).fill(start);
    await page.locator('.rp-source-dropdown summary').first().click();
    await page.locator('.rp-source-menu').getByLabel('Minna · Bài 1', { exact: false }).first().check();
    assert.equal(await page.locator('.rp-picker input:checked').count(), 0, 'Whole groups do not require individually checked words');
    assert(await page.getByRole('button', { name: 'Lưu lịch học', exact: true }).isEnabled());
    await page.getByRole('button', { name: 'Lưu lịch học', exact: true }).click();
    await page.locator('.rp-sessions button').first().click();
    await page.getByRole('button', { name: 'Quiz', exact: true }).click();
    await page.locator('.rp-quiz-options button').first().click();
    const choices = await page.locator('.rp-quiz-options button').allTextContents();
    await page.getByRole('button', { name: 'Kiểm tra', exact: true }).click();
    assert.deepEqual(await page.locator('.rp-quiz-options button').allTextContents(), choices, 'Answers stay in place after grading');
    assert(await page.getByRole('button', { name: 'Tự nhập', exact: true }).isDisabled(), 'Cannot grade the same question again by switching mode');
    await page.reload();
    await page.locator('.rp-sessions button').first().waitFor();
    assert.equal(await page.locator('.rp-sessions button').count(), 1, 'Plan survives reload');

    // A valid schedule can start before any sources have been assigned.
    await page.getByRole('button', { name: 'Sửa lịch', exact: true }).click();
    const tomorrow = new Date(`${start}T12:00:00`);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextDate = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;
    await page.getByRole('combobox', { name: /Cách chọn ngày/ }).selectOption('custom');
    await page.getByLabel('Đến ngày', { exact: true }).fill(nextDate);
    await page.getByLabel('Các ngày YYYY-MM-DD, cách nhau bằng dấu phẩy').fill(`${start}, ${nextDate}`);
    await page.locator('.rp-source-dropdown summary').first().click();
    await page.locator('.rp-source-menu').first().locator('input:checked').uncheck();
    await page.locator('.rp-source-dropdown summary').nth(1).click();
    await page.locator('.rp-source-menu').nth(1).getByLabel('Minna · Bài 1', { exact: false }).first().check();
    await page.getByRole('button', { name: 'Lưu lịch học', exact: true }).click();
    await page.locator('.rp-sessions button').first().click();
    await page.getByRole('heading', { name: 'Buổi này chưa có từ để học' }).waitFor();
    assert.deepEqual(errors, [], 'No browser runtime or console errors');
    console.log(`PASS: ${process.env.UI_INTERACTIONS_ONLY ? "interaction checks" : `${routes.length} routes at four widths and interactions`}; mobile focus trap, alphabet selection, quiz focus, handwriting, Repeat group saving, persistence and empty sessions.`);
    console.log(`Screenshots: ${out}`);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
