import test from 'node:test';
import assert from 'node:assert/strict';
import { findMatches, foldText, headerTokens, installMenuPremium } from './menuPremium.js';

test('menu matches are case-insensitive and treat ё as е', () => {
 assert.deepEqual(findMatches('Отчёты по картам', ['отчет']), [[0, 5]]);
 assert.deepEqual(findMatches('КАРТЫ и карты', ['карт']), [[0, 4], [8, 12]]);
 assert.deepEqual(findMatches('Cashback', ['BACK']), [[4, 8]]);
});

test('menu query keeps spaces like the DynamicMenu filter does', () => {
 assert.deepEqual(findMatches('Массовый выпуск', ['вый вы']), [[5, 11]]);
 assert.deepEqual(findMatches('Массовый выпуск', ['   ']), []);
});

test('header tokens are highlighted independently and overlaps merge', () => {
 const tokens = headerTokens('  Выпуск, карт ');
 assert.deepEqual(tokens, ['выпуск', 'карт']);
 assert.deepEqual(findMatches('Выпуск карт', tokens), [[0, 6], [7, 11]]);
 assert.deepEqual(findMatches('аааа', ['аа', 'ааа']), [[0, 4]]);
});

test('text whose case folding changes length is skipped, never mis-highlighted', () => {
 assert.equal(foldText('İstanbul'), null);
 assert.deepEqual(findMatches('İstanbul', ['stan']), []);
 assert.deepEqual(findMatches(null, ['a']), []);
});

test('installing without a DOM is a harmless no-op', () => {
 const cleanup = installMenuPremium(undefined);
 assert.equal(typeof cleanup, 'function');
 cleanup();
});
