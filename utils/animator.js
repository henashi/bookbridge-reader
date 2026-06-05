/*
 * 文件名: utils/animator.js
 * 功能描述: 提供简单动画器，用于数值平滑过渡。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 数值动画器。
 */
export class Animator {
  /**
   * 执行动画。
   * @param {number} from 起始值。
   * @param {number} to 结束值。
   * @param {number} duration 动画时长。
   * @param {(value:number)=>void} onUpdate 更新回调。
   * @returns {Promise<void>} 动画完成通知。
   */
  animate(from, to, duration, onUpdate) {
    return new Promise((resolve) => {
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const value = from + (to - from) * progress;
        onUpdate(value);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          resolve();
        }
      };
      requestAnimationFrame(step);
    });
  }
}