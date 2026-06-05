/*
 * 文件名: utils/rect.js
 * 功能描述: 提供矩形类，用于面板命中和范围判断。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 矩形结构。
 */
export class Rect {
  /**
   * @param {number} x 左上角 X。
   * @param {number} y 左上角 Y。
   * @param {number} width 宽度。
   * @param {number} height 高度。
   */
  constructor(x, y, width, height) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }

  /**
   * 判断点是否在矩形内。
   * @param {number} px 点 X。
   * @param {number} py 点 Y。
   * @returns {boolean} 判断结果。
   */
  contains(px, py) {
    return px >= this.x && py >= this.y && px <= this.x + this.width && py <= this.y + this.height;
  }
}