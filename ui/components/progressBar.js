/*
 * 文件名: ui/components/progressBar.js
 * 功能描述: 提供阅读进度条组件。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 进度条组件。
 */
export class ProgressBar {
  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'progress-track';
    this.fill = document.createElement('div');
    this.fill.className = 'progress-fill';
    this.element.appendChild(this.fill);
  }

  /**
   * 设置进度值。
   * @param {number} value 0 到 1 的进度值。
   * @returns {void}
   */
  setValue(value) {
    this.fill.style.width = `${Math.max(0, Math.min(1, value)) * 100}%`;
  }
}