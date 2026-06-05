/*
 * 文件名: core/stateMachine.js
 * 功能描述: 定义应用状态机，统一控制阅读器生命周期。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { APP_STATES } from '../config/constants.js';
import { createLogger } from '../utils/logger.js';

const logger = createLogger('StateMachine');

/**
 * 阅读器状态机。
 */
export class StateMachine {
  constructor() {
    this.current = APP_STATES.IDLE;
    this.transitions = {
      [APP_STATES.IDLE]: [APP_STATES.LOADING],
      [APP_STATES.LOADING]: [APP_STATES.READY, APP_STATES.ERROR],
      [APP_STATES.READY]: [APP_STATES.LOADING, APP_STATES.ERROR],
      [APP_STATES.ERROR]: [APP_STATES.LOADING, APP_STATES.IDLE]
    };
  }

  /**
   * 执行状态迁移。
   * @param {string} nextState 目标状态。
   * @returns {string} 当前状态。
   * @throws {Error} 当迁移非法时抛出异常。
   */
  transition(nextState) {
    if (!this.transitions[this.current]?.includes(nextState)) {
      throw new Error(`非法状态迁移: ${this.current} -> ${nextState}`);
    }
    logger.info('状态迁移', { from: this.current, to: nextState });
    this.current = nextState;
    return this.current;
  }
}