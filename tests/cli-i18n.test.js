const test = require('node:test'),
  assert = require('node:assert/strict');
const api = (() => {
  try {
    return require('../cli/i18n');
  } catch (e) {
    if (e.code !== 'MODULE_NOT_FOUND') throw e;
    return {};
  }
})();
test('UI locale follows system environment with an explicit override and English fallback', () => {
  assert.equal(typeof api.resolveLocale, 'function');
  assert.equal(api.resolveLocale('auto', { LANG: 'zh_CN.UTF-8' }), 'zh-CN');
  assert.equal(api.resolveLocale('auto', { LC_ALL: 'ja_JP.UTF-8' }), 'ja');
  assert.equal(api.resolveLocale('en', { LANG: 'zh_CN.UTF-8' }), 'en');
  assert.equal(api.resolveLocale('auto', { LANG: 'de_DE.UTF-8' }), 'de');
  assert.equal(api.locales.length, 10);
  for (const locale of api.locales.filter((locale) => locale !== 'en'))
    assert.notEqual(api.translate(locale, 'Select model'), 'Select model');
});
test('localized TUI keeps user/model code unchanged and translates controls and placeholders', () => {
  const { TerminalUI } = require('../cli/tui'),
    { renderScreen } = require('../cli/tui-screen');
  const ui = new TerminalUI({ project: '.', version: 'test', language: 'zh-CN' });
  const initial = renderScreen(ui.state, 120, 34).canvas.lines(false).join('\n');
  assert.match(initial, /描述任务/);
  assert.match(initial, /编程/);
  ui.notice('const Thinking = "Select model";', 'assistant');
  const conversation = renderScreen(ui.state, 120, 34).canvas.lines(false).join('\n');
  assert.match(conversation, /const Thinking = "Select model";/);
  ui.setLanguage('es');
  assert.equal(ui.state.language, 'es');
  ui.event({ type: 'cost', costUsd: 0.4 });
  ui.reset();
  assert.equal(ui.state.cost, null);
});
test('system notifications use the selected UI language without exposing task content', async () => {
  const { createTaskNotifications } = require('../src/services/task-notifications');
  for (const [language, word] of [
    ['zh-CN', '任务'],
    ['en', 'Task'],
    ['ja', 'タスク'],
    ['ko', '작업'],
    ['es', 'Tarea'],
    ['ru', 'Задача'],
    ['de', 'Aufgabe'],
    ['fr', 'Tâche'],
    ['it', 'Attività'],
    ['pt', 'Tarefa'],
  ]) {
    const received = [];
    const notifications = createTaskNotifications({
      enabled: true,
      send: async (value) => received.push(value),
    }).start({ language, source: 'cli' });
    await notifications.complete();
    assert.ok(received[0].title.includes(word), language);
  }
});
test('all command descriptions and update controls are translated in all ten supported languages', () => {
  const { commandCatalog } = require('../cli/tui');
  for (const locale of api.locales.filter((locale) => locale !== 'en')) {
    for (const item of commandCatalog())
      assert.notEqual(
        api.translate(locale, item.description),
        item.description,
        locale + ': ' + item.description,
      );
    for (const label of [
      'CLI updates',
      'Install CLI update?',
      'Update notifications',
      'Reasoning strength',
      'Copy message',
    ]) {
      assert.notEqual(api.translate(locale, label), label, locale + ': ' + label);
    }
  }
  assert.equal(api.translate('en', 'CLI updates'), 'CLI updates');
});

test('CLI locale registry resolves all regional variants and catalogue entries are complete', () => {
  const catalogue = require('../cli/i18n-locales');
  assert.ok(Object.keys(catalogue).length >= 450);
  const regional = {
    en: 'en_US.UTF-8',
    'zh-CN': 'zh_CN.UTF-8',
    ja: 'ja_JP.UTF-8',
    ko: 'ko_KR.UTF-8',
    es: 'es_ES.UTF-8',
    ru: 'ru_RU.UTF-8',
    de: 'de_DE.UTF-8',
    fr: 'fr_FR.UTF-8',
    it: 'it_IT.UTF-8',
    pt: 'pt_BR.UTF-8',
  };
  for (const locale of api.locales) {
    assert.equal(api.resolveLocale('auto', { LANG: regional[locale] }), locale);
    if (locale === 'en') continue;
    for (const [key, values] of Object.entries(catalogue))
      assert.ok(values[locale]?.trim(), locale + ': ' + key);
  }
});

test('language menu offers every supported locale and localizes invalid choices', async () => {
  const { configureGovernance } = require('../cli/governance-menu');
  let language;
  const context = {
    settings: () => ({}),
    saveSettings: (value) => {
      language = value.language;
    },
    notice() {},
    ui: {
      async choose(title, choices) {
        assert.equal(title, 'Language');
        assert.deepEqual(
          choices.map((item) => item.value),
          ['auto', ...api.locales],
        );
        assert.ok(choices.every((item) => item.command));
        return 'fr';
      },
      setLanguage(value) {
        assert.equal(value, 'fr');
      },
    },
  };
  await configureGovernance('language', '', context);
  assert.equal(language, 'fr');
  await assert.rejects(configureGovernance('language', 'invalid', context), (error) => {
    for (const locale of api.locales.filter((value) => value !== 'en')) {
      const translated = api.translate(locale, error.message);
      assert.notEqual(translated, error.message, locale);
      for (const code of ['auto', ...api.locales])
        assert.ok(translated.includes(code), locale + ': ' + code);
    }
    return true;
  });
});

test('release builder includes the complete locale catalogue and loads it from the archive', async (t) => {
  const fs = require('node:fs/promises'),
    path = require('node:path'),
    os = require('node:os');
  const { spawnSync } = require('node:child_process'),
    vm = require('node:vm');
  const root = path.resolve(__dirname, '..');
  const builderScript = path.join(root, 'scripts/build-cli.js');
  if (!require('node:fs').existsSync(builderScript)) {
    t.skip('release builder is not part of the runtime distribution');
    return;
  }
  const scratch = await fs.mkdtemp(path.join(os.tmpdir(), 'aelunae-i18n-package-'));
  t.after(() => fs.rm(scratch, { recursive: true, force: true }));
  const output = path.join(scratch, 'release.zip');
  const build = spawnSync(process.execPath, [builderScript, output], {
    cwd: root,
    encoding: 'utf8',
    windowsHide: true,
    timeout: 30000,
  });
  assert.equal(build.status, 0, build.stderr || build.error?.message);
  const zip = await require('jszip').loadAsync(await fs.readFile(output));
  const catalogueFile = zip.file('cli/i18n-locales.js');
  assert.ok(catalogueFile);
  const catalogue = { exports: {} };
  vm.runInNewContext(await catalogueFile.async('string'), { module: catalogue });
  const packed = { exports: {} };
  vm.runInNewContext(await zip.file('cli/i18n.js').async('string'), {
    module: packed,
    require(name) {
      assert.equal(name, './i18n-locales');
      return catalogue.exports;
    },
  });
  assert.deepEqual([...packed.exports.locales], api.locales);
  for (const locale of api.locales.filter((value) => value !== 'en')) {
    assert.equal(
      packed.exports.translate(locale, 'Select model'),
      api.translate(locale, 'Select model'),
    );
  }
});
