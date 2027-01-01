import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { expandHome } from '../dist/paths.js';

const home = path.join(path.sep, 'home', 'layman');

test('expandHome expands a bare tilde and tilde paths', () => {
  assert.equal(expandHome('~', home), home);
  assert.equal(expandHome('~/work', home), path.join(home, 'work'));
  assert.equal(expandHome('~\\work', home), path.join(home, 'work'));
});

test('expandHome leaves tilde-prefixed names unchanged', () => {
  assert.equal(expandHome('~backup', home), '~backup');
  assert.equal(expandHome('~other/work', home), '~other/work');
});

test('expandHome leaves other paths unchanged', () => {
  assert.equal(expandHome('/srv/work', home), '/srv/work');
  assert.equal(expandHome('relative/work', home), 'relative/work');
  assert.equal(expandHome('', home), '');
});
