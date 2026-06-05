/*
 * 文件名: core/timer.js
 * 功能描述: 提供帧计时器，用于心跳更新和统计信息刷新。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 帧计时器。
 */
export class FrameTimer {
  /**
   * @param {(delta:number)=>void} callback 每帧回调。
   */
  constructor(callback) {
    this.callback = callback;
    this.active = false;
    this.lastTime = 0;
    this.rafId = 0;
  }

  /**
   * 启动计时器。
   * @returns {void}
   */
  start() {
    this.active = true;
    const tick = (time) => {
      if (!this.active) {
        return;
      }
      const delta = this.lastTime ? time - this.lastTime : 0;
      this.lastTime = time;
      this.callback(delta);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  /**
   * 停止计时器。
   * @returns {void}
   */
  stop() {
    this.active = false;
    cancelAnimationFrame(this.rafId);
  }
}