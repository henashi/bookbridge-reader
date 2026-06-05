/*
 * 文件名: services/stateService.js
 * 功能描述: 负责状态机驱动、配置同步和界面状态维护。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { APP_STATES, EVENTS } from '../config/constants.js';
import { BaseService } from './baseService.js';

/**
 * 状态服务。
 */
export class StateService extends BaseService {
  /**
   * @param {import('../core/eventBus.js').EventBus} eventBus 事件总线。
   * @param {import('../core/stateMachine.js').StateMachine} stateMachine 状态机。
   * @param {import('../models/stateModel.js').StateModel} stateModel 状态模型。
   * @param {import('../models/configModel.js').ConfigModel} configModel 配置模型。
   */
  constructor(eventBus, stateMachine, stateModel, configModel) {
    super('StateService', eventBus);
    this.stateMachine = stateMachine;
    this.stateModel = stateModel;
    this.configModel = configModel;
  }

  /**
   * 切换应用状态。
   * @param {string} nextState 目标状态。
   * @param {string} message 状态描述。
   * @returns {void}
   */
  enter(nextState, message) {
    try {
      if (this.stateMachine.current !== nextState) {
        this.stateMachine.transition(nextState);
      }
      this.stateModel.patch({ status: nextState, message });
      this.eventBus.emit(EVENTS.STATUS, { type: nextState, message });
    } catch (error) {
      this.logger.error('状态切换失败', error);
      this.stateModel.patch({ status: APP_STATES.ERROR, message: '状态切换异常' });
    }
  }

  /**
   * 更新主题和字号。
   * @param {{theme?:string,fontSize?:number,lineHeight?:number}} patch 配置补丁。
   * @returns {void}
   */
  updateConfig(patch) {
    this.configModel.patch(patch);
  }
}