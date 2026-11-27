'use strict';
// The desktop catalog stays intact. CLI distribution is an explicit capability allowlist.
const plugins = new Set([
  'aelunae-context7',
  'aelunae-git-tools',
  'aelunae-json-tools',
  'aelunae-package-tools',
  'aelunae-project-tools',
  'aelunae-runtime-checks',
  'aelunae-web-search',
]);
const skills = new Set([
  'aelunae-architecture',
  'aelunae-code-review',
  'aelunae-codebase-inspection',
  'aelunae-debugging',
  'aelunae-designer',
  'aelunae-electron-ui',
  'aelunae-ui-design',
  'aelunae-implementation',
  'aelunae-mcp-development',
  'aelunae-product-planning',
  'aelunae-security',
  'aelunae-verification',
  'aelunae-web-research',
  'aelunae-browser-automation',
  'aelunae-web-extraction',
  'aelunae-webapp-testing',
  'aelunae-coding',
]);
function isCliExtension(entry) {
  return (
    entry.source === 'Aelunae Project' &&
    (entry.kind === 'plugins' ? plugins : skills).has(entry.name)
  );
}
module.exports = { isCliExtension };
