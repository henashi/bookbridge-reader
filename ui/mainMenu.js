/*
 * 文件名: ui/mainMenu.js
 * 功能描述: 提供主菜单，负责书籍打开、翻页和书签入口。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { EVENTS } from '../config/constants.js';
import { ICONS } from '../config/assets.js';
import { Menu } from './menu.js';
import { ButtonComponent } from './components/button.js';

/**
 * 主菜单。
 */
export class MainMenu extends Menu {
  /**
   * @param {import('../core/eventBus.js').EventBus} eventBus 事件总线。
   * @param {import('../resources/spriteManager.js').SpriteManager} spriteManager 图标管理器。
   */
  constructor(eventBus, spriteManager) {
    super('主菜单');
    const actions = [
      ['打开书籍', ICONS.open, () => eventBus.emit(EVENTS.OPEN_FILE)],
      ['上一段', ICONS.previous, () => eventBus.emit(EVENTS.JUMP_TO, { delta: -1 })],
      ['下一段', ICONS.next, () => eventBus.emit(EVENTS.JUMP_TO, { delta: 1 })],
      ['添加书签', ICONS.bookmark, () => eventBus.emit(EVENTS.ADD_BOOKMARK)]
    ];
    const buttons = actions.map(([label, icon, onClick]) => {
      return new ButtonComponent({
        label,
        icon: spriteManager.getIcon(icon),
        onClick
      }).element;
    });
    this.append(buttons);
  }
}