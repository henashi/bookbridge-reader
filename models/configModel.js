/*
 * 文件名: models/configModel.js
 * 功能描述: 定义配置模型，维护主题、字体与行高参数。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { BaseModel } from './baseModel.js';

/**
 * 配置模型。
 */
export class ConfigModel extends BaseModel {
  /**
   * @param {{theme:string,fontSize:number,lineHeight:number}} settings 初始设置。
   */
  constructor(settings) {
    super();
    this.theme = settings.theme;
    this.fontSize = settings.fontSize;
    this.lineHeight = settings.lineHeight;
  }
}