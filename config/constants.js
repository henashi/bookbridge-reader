/*
 * 文件名: config/constants.js
 * 功能描述: 定义全局常量、事件名和应用状态。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

export const PROJECT_NAME = 'BookBridge Reader';
export const PROJECT_NAME_ZH = '书桥阅读器';
export const APP_STATES = Object.freeze({
  IDLE: 'idle',
  LOADING: 'loading',
  READY: 'ready',
  ERROR: 'error'
});

export const EVENTS = Object.freeze({
  OPEN_FILE: 'open:file',
  BOOK_LOADED: 'book:loaded',
  CONTENT_READY: 'content:ready',
  ADD_BOOKMARK: 'bookmark:add',
  ADD_NOTE: 'note:add',
  REMOVE_BOOKMARK: 'bookmark:remove',
  JUMP_TO: 'reader:jump-to',
  SEARCH: 'reader:search',
  THEME_CHANGE: 'theme:change',
  FONT_CHANGE: 'font:change',
  STATUS: 'hud:status',
  PROGRESS: 'reader:progress',
  SAVE: 'reader:save'
});

export const STORAGE_KEYS = Object.freeze({
  DATA: 'bookbridge:data',
  CONFIG: 'bookbridge:config'
});

export const SUPPORTED_FORMATS = ['epub', 'pdf', 'txt'];