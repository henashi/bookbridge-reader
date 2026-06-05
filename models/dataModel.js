/*
 * 文件名: models/dataModel.js
 * 功能描述: 定义阅读数据模型，维护书库、书签、笔记和阅读进度。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { BaseModel } from './baseModel.js';
import { createId } from '../utils/helpers.js';

/**
 * 阅读数据模型。
 */
export class DataModel extends BaseModel {
  constructor() {
    super();
    this.library = [];
    this.currentBook = null;
    this.bookmarks = {};
    this.notes = {};
    this.progress = {};
  }

  /**
   * 设置当前书籍并更新书库。
   * @param {Record<string, any>} book 书籍信息。
   * @returns {void}
   */
  setCurrentBook(book) {
    this.currentBook = book;
    this.library = [book, ...this.library.filter((item) => item.id !== book.id)].slice(0, 20);
    this.patch({});
  }

  /**
   * 添加书签。
   * @param {string} bookId 书籍标识。
   * @param {Record<string, any>} payload 书签载荷。
   * @returns {Record<string, any>} 创建后的书签。
   */
  addBookmark(bookId, payload) {
    const bookmark = { id: createId('bookmark'), createdAt: new Date().toISOString(), ...payload };
    this.bookmarks[bookId] = [...(this.bookmarks[bookId] || []), bookmark];
    this.patch({});
    return bookmark;
  }

  /**
   * 添加笔记。
   * @param {string} bookId 书籍标识。
   * @param {Record<string, any>} payload 笔记载荷。
   * @returns {Record<string, any>} 创建后的笔记。
   */
  addNote(bookId, payload) {
    const note = { id: createId('note'), createdAt: new Date().toISOString(), ...payload };
    this.notes[bookId] = [...(this.notes[bookId] || []), note];
    this.patch({});
    return note;
  }

  /**
   * 保存进度。
   * @param {string} bookId 书籍标识。
   * @param {Record<string, any>} payload 进度信息。
   * @returns {void}
   */
  saveProgress(bookId, payload) {
    this.progress[bookId] = { ...this.progress[bookId], ...payload, updatedAt: new Date().toISOString() };
    this.patch({});
  }
}