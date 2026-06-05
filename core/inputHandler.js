/*
 * 文件名: core/inputHandler.js
 * 功能描述: 处理全局键盘输入，并通过事件总线广播交互指令。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { EVENTS } from '../config/constants.js';

/**
 * 输入处理器。
 */
export class InputHandler {
  /**
   * @param {import('./eventBus.js').EventBus} eventBus 事件总线。
   */
  constructor(eventBus) {
    this.eventBus = eventBus;
  }

  /**
   * 绑定文档键盘快捷键。
   * @param {Document} documentRef 当前文档对象。
   * @returns {void}
   */
  bind(documentRef) {
    documentRef.addEventListener('keydown', (event) => {
      const isCmd = event.ctrlKey || event.metaKey;
      if (isCmd && event.key.toLowerCase() === 'o') {
        event.preventDefault();
        this.eventBus.emit(EVENTS.OPEN_FILE);
      }
      if (isCmd && event.key.toLowerCase() === 'b') {
        event.preventDefault();
        this.eventBus.emit(EVENTS.ADD_BOOKMARK);
      }
      if (isCmd && event.key.toLowerCase() === 'f') {
        event.preventDefault();
        this.eventBus.emit(EVENTS.SEARCH, { focusOnly: true });
      }
      if (event.key === 'ArrowRight') {
        this.eventBus.emit(EVENTS.JUMP_TO, { delta: 1 });
      }
      if (event.key === 'ArrowLeft') {
        this.eventBus.emit(EVENTS.JUMP_TO, { delta: -1 });
      }
    });
  }
}