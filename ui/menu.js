/*
 * 文件名: ui/menu.js
 * 功能描述: 提供菜单基类，用于组合顶部工具栏分组。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 菜单基类。
 */
export class Menu {
  constructor(title) {
    this.element = document.createElement('div');
    this.element.className = 'row';
    this.element.setAttribute('aria-label', title);
  }

  /**
   * 挂载子元素。
   * @param {HTMLElement[]} items 子元素集合。
   * @returns {HTMLElement} 当前菜单元素。
   */
  append(items) {
    items.forEach((item) => this.element.appendChild(item));
    return this.element;
  }
}