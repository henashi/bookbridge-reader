/*
 * 文件名: core/eventBus.js
 * 功能描述: 提供轻量级事件总线，实现模块间解耦通信。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { createLogger } from '../utils/logger.js';

const logger = createLogger('EventBus');

/**
 * 事件总线。
 */
export class EventBus {
  constructor() {
    this.listeners = new Map();
  }

  /**
   * 注册事件监听。
   * @param {string} eventName 事件名。
   * @param {(payload:any)=>void} handler 回调函数。
   * @returns {() => void} 注销函数。
   */
  on(eventName, handler) {
    const handlers = this.listeners.get(eventName) ?? new Set();
    handlers.add(handler);
    this.listeners.set(eventName, handlers);
    return () => this.off(eventName, handler);
  }

  /**
   * 注销事件监听。
   * @param {string} eventName 事件名。
   * @param {(payload:any)=>void} handler 回调函数。
   * @returns {void}
   */
  off(eventName, handler) {
    this.listeners.get(eventName)?.delete(handler);
  }

  /**
   * 发送事件。
   * @param {string} eventName 事件名。
   * @param {any} payload 事件载荷。
   * @returns {void}
   */
  emit(eventName, payload = {}) {
    logger.info('事件派发', { eventName });
    this.listeners.get(eventName)?.forEach((handler) => {
      try {
        handler(payload);
      } catch (error) {
        logger.error(`事件处理失败: ${eventName}`, error);
      }
    });
  }
}