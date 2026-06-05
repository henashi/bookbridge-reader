/*
 * 文件名: resources/soundManager.js
 * 功能描述: 维护轻量提示音，在关键操作完成时提供音频反馈。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 提示音管理器。
 */
export class SoundManager {
  /**
   * 播放提示音。
   * @returns {void}
   */
  playNotice() {
    try {
      if (typeof window === 'undefined' || !window.AudioContext) {
        return;
      }
      const context = new AudioContext();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = 660;
      gain.gain.value = 0.03;
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.08);
    } catch (error) {
      console.warn('提示音播放失败', error);
    }
  }
}