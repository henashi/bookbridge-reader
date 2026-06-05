/*
 * 文件名: ui/hud.js
 * 功能描述: 提供 HUD 提示组件，用于展示状态消息。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * HUD 组件。
 */
export class HUD {
  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'badge';
    this.element.textContent = '系统待命';
  }

  /**
   * 更新提示文本。
   * @param {string} message 提示内容。
   * @returns {void}
   */
  show(message) {
    this.element.textContent = message;
  }
}