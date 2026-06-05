/*
 * 文件名: tests/testUtils.js
 * 功能描述: 覆盖工具模块的基础函数测试。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp, formatPercent, highlightText, slugify } from '../utils/helpers.js';
import { StorageAdapter } from '../utils/storage.js';

test('helpers 应正确处理裁剪与格式化', () => {
  assert.equal(clamp(20, 0, 10), 10);
  assert.equal(formatPercent(0.32), '32%');
  assert.equal(slugify('Book Bridge Reader'), 'book-bridge-reader');
});

test('highlightText 应插入高亮标签', () => {
  const result = highlightText('hello reader', 'reader');
  assert.ok(result.includes('<mark>reader</mark>'));
});

test('StorageAdapter 应支持 Map 回退', () => {
  const storage = new StorageAdapter(new Map());
  storage.set('demo', { value: 1 });
  assert.deepEqual(storage.get('demo'), { value: 1 });
});