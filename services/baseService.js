/*
 * 文件名: services/baseService.js
 * 功能描述: 提供基础服务类，统一持有事件总线与日志对象。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { createLogger } from '../utils/logger.js';

/**
 * 服务基类。
 */
export class BaseService {
  /**
   * @param {string} scope 作用域名称。
   * @param {import('../core/eventBus.js').EventBus} eventBus 事件总线。
   */
  constructor(scope, eventBus) {
    this.eventBus = eventBus;
    this.logger = createLogger(scope);
  }
}