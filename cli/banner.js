'use strict';
const { setTimeout: delay } = require('node:timers/promises');
const { brandName } = require('./tui-art');

function frame(tick = 0, { width = 80, color = true, final = false, language } = {}) {
  const dim = (text) => (color ? '\x1b[90m' + text + '\x1b[0m' : text);
  const bright = (text) => (color ? '\x1b[1m' + text + '\x1b[0m' : text);
  const tagline = require('./i18n').translate(
    language || require('./i18n').resolveLocale(process.env.AELUNAE_LANGUAGE),
    'Build with intent.',
  );
  const revealed = final ? brandName : brandName.slice(0, tick + 1);
  const heading = '  Æ  ' + revealed;
  return [bright(heading), dim(width < 54 ? '     CODE' : '     CODE  /  ' + tagline)];
}
async function showBanner({
  stream = process.stdout,
  animate = true,
  env = process.env,
  signal,
} = {}) {
  const terminal = Boolean(stream.isTTY) && env.TERM !== 'dumb';
  const color = terminal && !Object.hasOwn(env, 'NO_COLOR');
  const options = {
    width: stream.columns || 80,
    color,
    language: require('./i18n').resolveLocale(env.AELUNAE_LANGUAGE, env),
  };
  if (!terminal || !animate || env.AELUNAE_NO_ANIMATION === '1' || (stream.rows || 24) < 14) {
    stream.write('\n' + frame(13, { ...options, final: true }).join('\n') + '\n');
    return;
  }
  let lines = frame(0, options),
    resized = false;
  const resize = () => {
    resized = true;
  };
  stream.on?.('resize', resize);
  stream.write('\n\x1b[?25l' + lines.join('\n'));
  try {
    for (let tick = 1; tick < brandName.length; tick++) {
      await delay(55, undefined, { signal });
      // Avoid rewriting an obsolete cursor region after the user resizes the terminal.
      if (resized) {
        stream.write('\n' + brandName + ' Code');
        break;
      }
      stream.write(`\r\x1b[${lines.length - 1}A`);
      lines = frame(tick, { ...options, final: tick === brandName.length - 1 });
      stream.write(lines.map((line) => '\x1b[2K' + line).join('\n'));
    }
  } finally {
    stream.off?.('resize', resize);
    stream.write('\x1b[0m\x1b[?25h\n');
  }
}
module.exports = { frame, showBanner };
