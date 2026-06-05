/*
 * 文件名: tests/testModels.js
 * 功能描述: 覆盖模型层的核心行为测试。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { ConfigModel } from '../models/configModel.js';
import { DataModel } from '../models/dataModel.js';

test('DataModel 应记录当前书籍与书库顺序', () => {
  const model = new DataModel();
  model.setCurrentBook({ id: 'a', title: 'Alpha', author: 'A', type: 'txt' });
  model.setCurrentBook({ id: 'b', title: 'Beta', author: 'B', type: 'pdf' });
  assert.equal(model.library[0].id, 'b');
  assert.equal(model.currentBook.title, 'Beta');
});

test('DataModel 应保存书签、笔记和进度', () => {
  const model = new DataModel();
  model.addBookmark('book-1', { label: '第一章', index: 0 });
  model.addNote('book-1', { text: '重点段落', anchor: 0 });
  model.saveProgress('book-1', { percent: 0.25 });
  assert.equal(model.bookmarks['book-1'].length, 1);
  assert.equal(model.notes['book-1'].length, 1);
  assert.equal(model.progress['book-1'].percent, 0.25);
});

test('ConfigModel 应保留主题与排版参数', () => {
  const model = new ConfigModel({ theme: 'dark', fontSize: 18, lineHeight: 1.8 });
  model.patch({ theme: 'sepia', fontSize: 20 });
  assert.equal(model.theme, 'sepia');
  assert.equal(model.fontSize, 20);
  assert.equal(model.lineHeight, 1.8);
});