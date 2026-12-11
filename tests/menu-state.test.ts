import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveMenuState } from '../lib/menu-state.ts';

test('default menu is page 1, all products', () => {
  assert.deepEqual(resolveMenuState({}), { status: 'available', page: 1, categoryId: null });
});
test('pages 2 and 3 have no supplied content', () => {
  for (const page of ['2', '3']) assert.equal(resolveMenuState({ page }).status, 'unavailable');
});
test('category without source mapping is unavailable', () => {
  assert.equal(resolveMenuState({ category: '1' }).status, 'unavailable');
});
test('reject malformed or repeated page/category queries', () => {
  for (const page of ['0', '-1', '1.5', 'abc', '999', ['1','2']])
    assert.equal(resolveMenuState({ page }).status, 'invalid');
  for (const category of ['6', '', ['1','2']])
    assert.equal(resolveMenuState({ category }).status, 'invalid');
});
test('categoryId is supported and never silently shows all products', () => {
  assert.deepEqual(resolveMenuState({ categoryId: '1' }), { status: 'unavailable', page: 1, categoryId: '1' });
  assert.equal(resolveMenuState({ categoryId: '1', category: '2' }).status, 'invalid');
  assert.equal(resolveMenuState({ categoryId: ['1','2'] }).status, 'invalid');
  assert.equal(resolveMenuState({ categoryId: '1', category: '1' }).status, 'unavailable');
});
