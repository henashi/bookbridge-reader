/*
 * 文件名: ui/components/text.js
 * 功能描述: 提供文本组件，用于标题与说明信息展示。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 文本组件。
 */
export class TextComponent {
  /**
   * @param {string} tagName HTML 标签名。
   * @param {string} text 文本内容。
   * @param {string} className 样式类名。
   */
  constructor(tagName, text, className = '') {
    this.element = document.createElement(tagName);
    this.element.textContent = text;
    this.element.className = className;
  }

  /**
   * 更新文本。
   * @param {string} text 新文本。
   * @returns {void}
   */
  setText(text) {
    this.element.textContent = text;
  }
}