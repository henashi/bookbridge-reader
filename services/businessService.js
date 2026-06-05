/*
 * 文件名: services/businessService.js
 * 功能描述: 编排书籍读取、书签笔记管理、搜索与持久化逻辑。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { APP_STATES, EVENTS } from '../config/constants.js';
import { clamp } from '../utils/helpers.js';
import { BaseService } from './baseService.js';

/**
 * 业务服务。
 */
export class BusinessService extends BaseService {
  /**
   * @param {import('../core/eventBus.js').EventBus} eventBus 事件总线。
   * @param {import('./dataService.js').DataService} dataService 数据服务。
   * @param {import('./stateService.js').StateService} stateService 状态服务。
   * @param {import('../models/dataModel.js').DataModel} dataModel 数据模型。
   * @param {import('../models/stateModel.js').StateModel} stateModel 状态模型。
   * @param {import('../models/configModel.js').ConfigModel} configModel 配置模型。
   * @param {import('../resources/soundManager.js').SoundManager} soundManager 声音管理器。
   */
  constructor(eventBus, dataService, stateService, dataModel, stateModel, configModel, soundManager) {
    super('BusinessService', eventBus);
    this.dataService = dataService;
    this.stateService = stateService;
    this.dataModel = dataModel;
    this.stateModel = stateModel;
    this.configModel = configModel;
    this.soundManager = soundManager;
  }

  /**
   * 注册事件监听。
   * @returns {void}
   */
  bind() {
    this.eventBus.on(EVENTS.OPEN_FILE, async ({ file } = {}) => {
      if (file) {
        await this.openFile(file);
      }
    });
    this.eventBus.on(EVENTS.ADD_BOOKMARK, () => this.addBookmark());
    this.eventBus.on(EVENTS.ADD_NOTE, ({ text, anchor } = {}) => {
      this.addNote(text, anchor);
    });
    this.eventBus.on(EVENTS.THEME_CHANGE, ({ theme } = {}) => {
      this.updateConfig({ theme });
    });
    this.eventBus.on(EVENTS.FONT_CHANGE, ({ fontSize, lineHeight } = {}) => {
      this.updateConfig({ fontSize, lineHeight });
    });
    this.eventBus.on(EVENTS.SEARCH, ({ query } = {}) => this.search(query));
    this.eventBus.on(EVENTS.JUMP_TO, ({ delta, index, location } = {}) => {
      this.jumpTo(delta, index, location);
    });
    this.eventBus.on(EVENTS.PROGRESS, (payload) => this.saveProgress(payload));
    this.eventBus.on(EVENTS.SAVE, () => this.persist());
  }

  /**
   * 启动服务并恢复本地配置。
   * @returns {void}
   */
  bootstrap() {
    const snapshot = this.dataService.loadWorkspace();
    this.dataModel.patch(snapshot.data);
    this.configModel.patch(snapshot.config);
    this.emitSnapshot({ statusMessage: '已恢复本地阅读偏好' });
  }

  /**
   * 打开并解析文件。
   * @param {File} file 浏览器文件对象。
   * @returns {Promise<void>} 无返回值。
   */
  async openFile(file) {
    try {
      this.stateService.enter(APP_STATES.LOADING, '正在解析书籍');
      const book = await this.dataService.loadBook(file);
      this.dataModel.setCurrentBook(book);
      this.stateModel.patch({ sectionIndex: 0, searchTerm: '' });
      this.stateService.enter(APP_STATES.READY, `已打开《${book.title}》`);
      this.soundManager.playNotice();
      this.persist();
      this.emitSnapshot({ statusMessage: `成功加载《${book.title}》` });
    } catch (error) {
      this.logger.error('打开书籍失败', error);
      this.stateService.enter(APP_STATES.ERROR, '书籍解析失败，请检查文件格式');
      this.emitSnapshot({ statusMessage: '书籍解析失败' });
    }
  }

  /**
   * 添加书签。
   * @returns {void}
   */
  addBookmark() {
    const book = this.dataModel.currentBook;
    if (!book) {
      return;
    }
    const section = this.stateModel.sectionIndex;
    const location = this.dataModel.progress[book.id]?.location || section;
    this.dataModel.addBookmark(book.id, {
      label: `书签 ${section + 1}`,
      index: section,
      location
    });
    this.persist();
    this.emitSnapshot({ statusMessage: '书签已保存' });
  }

  /**
   * 添加笔记。
   * @param {string} text 笔记内容。
   * @param {string|number|null} anchor 笔记锚点。
   * @returns {void}
   */
  addNote(text, anchor = null) {
    const book = this.dataModel.currentBook;
    if (!book || !text?.trim()) {
      return;
    }
    this.dataModel.addNote(book.id, {
      text: text.trim(),
      anchor:
        anchor ??
        this.dataModel.progress[book.id]?.location ??
        this.stateModel.sectionIndex
    });
    this.persist();
    this.emitSnapshot({ statusMessage: '笔记已记录' });
  }

  /**
   * 更新主题和阅读参数。
   * @param {{theme?:string,fontSize?:number,lineHeight?:number}} patch 配置补丁。
   * @returns {void}
   */
  updateConfig(patch) {
    this.stateService.updateConfig({
      theme: patch.theme ?? this.configModel.theme,
      fontSize: patch.fontSize ?? this.configModel.fontSize,
      lineHeight: patch.lineHeight ?? this.configModel.lineHeight
    });
    this.persist();
    this.emitSnapshot({ statusMessage: '阅读设置已更新' });
  }

  /**
   * 更新搜索词。
   * @param {string} query 搜索关键词。
   * @returns {void}
   */
  search(query = '') {
    this.stateModel.patch({ searchTerm: query.trim() });
    this.emitSnapshot({
      statusMessage: query ? `搜索关键词：${query}` : '已清空搜索条件'
    });
  }

  /**
   * 跳转到指定位置。
   * @param {number|undefined} delta 相对位移。
   * @param {number|undefined} index 目标索引。
   * @param {string|undefined} location EPUB 目标位置。
   * @returns {void}
   */
  jumpTo(delta, index, location) {
    const currentBook = this.dataModel.currentBook;
    if (!currentBook) {
      return;
    }
    if (typeof location === 'string') {
      this.emitSnapshot({ jump: { location }, statusMessage: '正在跳转阅读位置' });
      return;
    }
    const lastIndex = Math.max((currentBook.sections?.length || 1) - 1, 0);
    const nextIndex = typeof index === 'number'
      ? index
      : this.stateModel.sectionIndex + (delta || 0);
    this.stateModel.patch({ sectionIndex: clamp(nextIndex, 0, lastIndex) });
    this.emitSnapshot({
      jump: { index: this.stateModel.sectionIndex },
      statusMessage: '已更新阅读位置'
    });
  }

  /**
   * 保存阅读进度。
   * @param {{percent?:number,index?:number,location?:string}} payload 进度信息。
   * @returns {void}
   */
  saveProgress(payload = {}) {
    const book = this.dataModel.currentBook;
    if (!book) {
      return;
    }
    if (typeof payload.index === 'number') {
      this.stateModel.patch({ sectionIndex: payload.index });
    }
    this.dataModel.saveProgress(book.id, payload);
    this.persist();
    this.emitSnapshot();
  }

  /**
   * 将当前数据写入本地存储。
   * @returns {void}
   */
  persist() {
    this.dataService.saveWorkspace(this.dataModel.toJSON(), this.configModel.toJSON());
  }

  /**
   * 向界面层发送统一快照。
   * @param {{jump?:Record<string, any>,statusMessage?:string}} extra 附加信息。
   * @returns {void}
   */
  emitSnapshot(extra = {}) {
    const book = this.dataModel.currentBook;
    const progress = book ? this.dataModel.progress[book.id] || {} : {};
    this.eventBus.emit(EVENTS.CONTENT_READY, {
      book,
      library: this.dataModel.library,
      bookmarks: book ? this.dataModel.bookmarks[book.id] || [] : [],
      notes: book ? this.dataModel.notes[book.id] || [] : [],
      progress,
      state: this.stateModel.toJSON(),
      config: this.configModel.toJSON(),
      jump: extra.jump || null
    });
    if (extra.statusMessage) {
      this.eventBus.emit(EVENTS.STATUS, {
        type: 'info',
        message: extra.statusMessage
      });
    }
  }
}