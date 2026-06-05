/*
 * 文件名: ui/components/button.js
 * 功能描述: 提供可复用按钮组件。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 按钮组件。
 */
export class ButtonComponent {
  /**
   * @param {{label:string,icon?:string,onClick?:()=>void}} options 按钮配置。
   */
  constructor(options) {
    this.element = document.createElement('button');
    this.element.type = 'button';
    this.element.className = 'button';
    this.element.textContent = `${options.icon ? `${options.icon} ` : ''}${options.label}`;
    if (options.onClick) {
      this.element.addEventListener('click', options.onClick);
    }
  }
}