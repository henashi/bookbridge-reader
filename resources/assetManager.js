/*
 * 文件名: resources/assetManager.js
 * 功能描述: 维护资源缓存，包括主题列表和模板片段。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { THEMES } from '../config/themes.js';

/**
 * 资源管理器。
 */
export class AssetManager {
  constructor() {
    this.cache = new Map();
  }

  /**
   * 获取主题集合。
   * @returns {typeof THEMES} 主题对象。
   */
  getThemes() {
    if (!this.cache.has('themes')) {
      this.cache.set('themes', THEMES);
    }
    return this.cache.get('themes');
  }
}