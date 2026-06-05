/*
 * 文件名: models/baseModel.js
 * 功能描述: 提供基础模型能力，支持更新时间戳和序列化。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 基础模型。
 */
export class BaseModel {
  constructor() {
    this.updatedAt = new Date().toISOString();
  }

  /**
   * 合并数据并更新时间。
   * @param {Record<string, any>} patch 更新补丁。
   * @returns {void}
   */
  patch(patch) {
    Object.assign(this, patch);
    this.updatedAt = new Date().toISOString();
  }

  /**
   * 导出为 JSON 对象。
   * @returns {Record<string, any>} JSON 数据。
   */
  toJSON() {
    return { ...this };
  }
}