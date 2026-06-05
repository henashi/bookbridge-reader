/*
 * 文件名: ui/settingsMenu.js
 * 功能描述: 提供设置菜单，负责主题、字号和搜索操作。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { EVENTS } from '../config/constants.js';
import { Menu } from './menu.js';

/**
 * 设置菜单。
 */
export class SettingsMenu extends Menu {
  /**
   * @param {import('../core/eventBus.js').EventBus} eventBus 事件总线。
   * @param {Record<string, any>} themes 主题集合。
   */
  constructor(eventBus, themes) {
    super('设置菜单');
    this.themeSelect = document.createElement('select');
    this.themeSelect.className = 'select';
    Object.values(themes).forEach((theme) => {
      const option = document.createElement('option');
      option.value = theme.id;
      option.textContent = theme.name;
      this.themeSelect.appendChild(option);
    });
    this.themeSelect.addEventListener('change', () => {
      eventBus.emit(EVENTS.THEME_CHANGE, { theme: this.themeSelect.value });
    });

    this.fontRange = document.createElement('input');
    this.fontRange.className = 'input';
    this.fontRange.type = 'range';
    this.fontRange.min = '14';
    this.fontRange.max = '28';
    this.fontRange.step = '1';
    this.fontRange.addEventListener('input', () => {
      eventBus.emit(EVENTS.FONT_CHANGE, { fontSize: Number(this.fontRange.value) });
    });

    this.searchInput = document.createElement('input');
    this.searchInput.className = 'input';
    this.searchInput.placeholder = '搜索正文关键字';
    this.searchInput.addEventListener('change', () => {
      eventBus.emit(EVENTS.SEARCH, { query: this.searchInput.value });
    });

    this.append([this.themeSelect, this.fontRange, this.searchInput]);
  }
}