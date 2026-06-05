/*
 * 文件名: utils/storage.js
 * 功能描述: 提供安全的本地存储封装，支持浏览器与内存回退模式。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { createLogger } from './logger.js';

const logger = createLogger('Storage');

/**
 * 安全存储适配器。
 */
export class StorageAdapter {
  /**
   * @param {Storage|Map<string, string>|null} provider 外部存储实现。
   */
  constructor(provider = null) {
    this.provider = provider ?? (typeof localStorage !== 'undefined' ? localStorage : new Map());
  }

  /**
   * 写入 JSON 数据。
   * @param {string} key 键名。
   * @param {unknown} value 值。
   * @returns {void}
   */
  set(key, value) {
    try {
      const payload = JSON.stringify(value);
      if (this.provider instanceof Map) {
        this.provider.set(key, payload);
      } else {
        this.provider.setItem(key, payload);
      }
      logger.info('存储写入成功', { key });
    } catch (error) {
      logger.error('存储写入失败', error);
    }
  }

  /**
   * 读取 JSON 数据。
   * @param {string} key 键名。
   * @param {unknown} fallback 默认值。
   * @returns {unknown} 读取结果。
   */
  get(key, fallback = null) {
    try {
      const raw = this.provider instanceof Map ? this.provider.get(key) : this.provider.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      logger.warn('存储读取失败，返回默认值', { key, error });
      return fallback;
    }
  }
}