/*
 * 文件名: resources/spriteManager.js
 * 功能描述: 维护 SVG 图标资源，按键名返回图标字符串。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 图标资源管理器。
 */
export class SpriteManager {
  constructor() {
    this.icons = {
      'book-open': '📂',
      bookmark: '🔖',
      'sticky-note': '📝',
      search: '🔍',
      'chevron-left': '◀',
      'chevron-right': '▶',
      palette: '🎨'
    };
  }

  /**
   * 获取图标。
   * @param {string} key 图标键名。
   * @returns {string} 图标文本。
   */
  getIcon(key) {
    return this.icons[key] || '•';
  }
}