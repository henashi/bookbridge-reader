/*
 * 文件名: config/settings.js
 * 功能描述: 提供全局设置对象，并从环境变量中读取默认值。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 应用设置模型。
 */
export class Settings {
  /**
   * 创建设置实例。
   */
  constructor() {
    const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};
    this.theme = env.APP_THEME || 'dark';
    this.fontSize = Number(env.APP_FONT_SIZE || 18);
    this.lineHeight = Number(env.APP_LINE_HEIGHT || 1.8);
    this.notesLimit = Number(env.APP_NOTES_LIMIT || 100);
    this.libraryLimit = Number(env.APP_LIBRARY_LIMIT || 20);
  }
}