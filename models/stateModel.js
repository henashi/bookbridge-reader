/*
 * 文件名: models/stateModel.js
 * 功能描述: 定义界面状态模型，维护当前工作状态与视图上下文。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { BaseModel } from './baseModel.js';
import { APP_STATES } from '../config/constants.js';

/**
 * 状态模型。
 */
export class StateModel extends BaseModel {
  constructor() {
    super();
    this.status = APP_STATES.IDLE;
    this.message = '准备就绪';
    this.sectionIndex = 0;
    this.searchTerm = '';
  }
}