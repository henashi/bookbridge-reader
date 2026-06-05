/*
 * 文件名: utils/vector.js
 * 功能描述: 提供二维向量类，用于布局与简单几何计算。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 二维向量。
 */
export class Vector2 {
  /**
   * @param {number} x X 坐标。
   * @param {number} y Y 坐标。
   */
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }

  /**
   * @param {Vector2} other 目标向量。
   * @returns {Vector2} 相加结果。
   */
  add(other) {
    return new Vector2(this.x + other.x, this.y + other.y);
  }

  /**
   * @param {number} factor 缩放系数。
   * @returns {Vector2} 缩放后的向量。
   */
  scale(factor) {
    return new Vector2(this.x * factor, this.y * factor);
  }
}