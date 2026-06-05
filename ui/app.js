/*
 * 文件名: ui/app.js
 * 功能描述: 构建阅读器主界面，负责渲染书籍内容、目录、书签和笔记。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { EVENTS, PROJECT_NAME, PROJECT_NAME_ZH } from '../config/constants.js';
import { formatPercent, highlightText } from '../utils/helpers.js';
import { MainMenu } from './mainMenu.js';
import { SettingsMenu } from './settingsMenu.js';
import { ProgressBar } from './components/progressBar.js';
import { TextComponent } from './components/text.js';
import { HUD } from './hud.js';

/**
 * 主界面视图。
 */
export class AppView {
  /**
   * @param {HTMLElement} root 根容器。
   * @param {import('../core/eventBus.js').EventBus} eventBus 事件总线。
   * @param {import('../resources/assetManager.js').AssetManager} assetManager 资源管理器。
   * @param {import('../resources/spriteManager.js').SpriteManager} spriteManager 图标管理器。
   */
  constructor(root, eventBus, assetManager, spriteManager) {
    this.root = root;
    this.eventBus = eventBus;
    this.assetManager = assetManager;
    this.spriteManager = spriteManager;
    this.progressBar = new ProgressBar();
    this.hud = new HUD();
    this.rendition = null;
    this.currentBook = null;
    this.renderedBookId = '';
  }

  /**
   * 初始化界面结构。
   * @returns {void}
   */
  mount() {
    const themes = this.assetManager.getThemes();
    this.mainMenu = new MainMenu(this.eventBus, this.spriteManager);
    this.settingsMenu = new SettingsMenu(this.eventBus, themes);
    this.titleText = new TextComponent(
      'h1',
      `${PROJECT_NAME} ${PROJECT_NAME_ZH}`,
      'meta-title'
    );
    this.subtitleText = new TextComponent('p', '等待导入本地书籍', 'meta-subtitle');
    this.root.innerHTML = '';
    this.root.className = 'reader-shell';
    this.root.append(
      this.buildToolbar(),
      this.buildSidebar(),
      this.buildReader(),
      this.buildInspector(),
      this.buildFooter()
    );
    this.bindEvents();
  }

  /**
   * 生成顶部工具栏。
   * @returns {HTMLElement} 工具栏元素。
   */
  buildToolbar() {
    const toolbar = document.createElement('header');
    toolbar.className = 'toolbar';
    toolbar.append(this.hud.element, this.mainMenu.element, this.settingsMenu.element);
    return toolbar;
  }

  /**
   * 生成左侧栏。
   * @returns {HTMLElement} 左侧栏元素。
   */
  buildSidebar() {
    const panel = document.createElement('aside');
    panel.className = 'panel panel--sidebar';
    this.libraryList = document.createElement('div');
    this.libraryList.className = 'stack';
    this.tocList = document.createElement('div');
    this.tocList.className = 'stack';
    panel.append(
      this.titleText.element,
      this.subtitleText.element,
      this.libraryList,
      this.tocList
    );
    return panel;
  }

  /**
   * 生成阅读主区域。
   * @returns {HTMLElement} 主区域元素。
   */
  buildReader() {
    const panel = document.createElement('main');
    panel.className = 'panel panel--reader';
    this.readerMeta = document.createElement('div');
    this.readerMeta.className = 'card';
    this.readerMeta.innerHTML = '<div class="small">未打开书籍</div>';
    this.epubHost = document.createElement('div');
    this.epubHost.className = 'epub-frame hidden';
    this.textHost = document.createElement('div');
    this.textHost.className = 'reader-content';
    panel.append(this.readerMeta, this.epubHost, this.textHost);
    return panel;
  }

  /**
   * 生成右侧栏。
   * @returns {HTMLElement} 右侧栏元素。
   */
  buildInspector() {
    const panel = document.createElement('aside');
    panel.className = 'panel panel--inspector';
    this.bookmarkList = document.createElement('div');
    this.bookmarkList.className = 'stack';
    this.noteList = document.createElement('div');
    this.noteList.className = 'stack';
    this.noteInput = document.createElement('textarea');
    this.noteInput.className = 'textarea';
    this.noteInput.rows = 4;
    this.noteInput.placeholder = '输入阅读笔记';
    this.noteButton = document.createElement('button');
    this.noteButton.type = 'button';
    this.noteButton.className = 'button';
    this.noteButton.textContent = '保存笔记';
    panel.append(this.noteInput, this.noteButton, this.bookmarkList, this.noteList);
    return panel;
  }

  /**
   * 生成底部区域。
   * @returns {HTMLElement} 底部元素。
   */
  buildFooter() {
    const footer = document.createElement('footer');
    footer.className = 'footer';
    this.progressText = document.createElement('span');
    this.progressText.className = 'small';
    this.progressText.textContent = '阅读进度 0%';
    footer.append(this.progressText, this.progressBar.element);
    return footer;
  }

  /**
   * 绑定界面事件。
   * @returns {void}
   */
  bindEvents() {
    this.fileInput = document.createElement('input');
    this.fileInput.type = 'file';
    this.fileInput.accept = '.epub,.pdf,.txt';
    this.fileInput.className = 'hidden';
    this.root.appendChild(this.fileInput);
    this.fileInput.addEventListener('change', () => {
      const file = this.fileInput.files?.[0];
      if (file) {
        this.eventBus.emit(EVENTS.OPEN_FILE, { file });
      }
      this.fileInput.value = '';
    });
    this.noteButton.addEventListener('click', () => {
      this.eventBus.emit(EVENTS.ADD_NOTE, {
        text: this.noteInput.value,
        anchor: this.getAnchor()
      });
      this.noteInput.value = '';
    });
    this.eventBus.on(EVENTS.OPEN_FILE, ({ file } = {}) => {
      if (!file) {
        this.fileInput.click();
      }
    });
    this.eventBus.on(EVENTS.SEARCH, ({ focusOnly } = {}) => {
      if (focusOnly) {
        this.settingsMenu.searchInput.focus();
      }
    });
    this.eventBus.on(EVENTS.STATUS, ({ message }) => this.hud.show(message));
  }

  /**
   * 同步界面状态。
   * @param {Record<string, any>} snapshot 统一视图快照。
   * @returns {Promise<void>} 异步更新结果。
   */
  async sync(snapshot) {
    this.currentBook = snapshot.book || null;
    this.applyTheme(snapshot.config);
    this.settingsMenu.themeSelect.value = snapshot.config.theme || 'dark';
    this.settingsMenu.fontRange.value = String(snapshot.config.fontSize || 18);
    this.settingsMenu.searchInput.value = snapshot.state.searchTerm || '';
    this.renderLibrary(snapshot.library || []);
    this.renderBookmarks(snapshot.bookmarks || []);
    this.renderNotes(snapshot.notes || []);
    this.renderToc(snapshot.book?.toc || []);
    this.renderMeta(snapshot.book, snapshot.progress);
    if (snapshot.book?.type === 'epub') {
      await this.renderEpub(snapshot.book, snapshot.progress, snapshot.jump);
    } else {
      this.renderText(snapshot.book, snapshot.state.searchTerm, snapshot.jump);
    }
    const percent = snapshot.progress.percent || 0;
    this.progressBar.setValue(percent);
    this.progressText.textContent = `阅读进度 ${formatPercent(percent)}`;
  }

  /**
   * 应用主题和阅读样式。
   * @param {Record<string, any>} config 配置对象。
   * @returns {void}
   */
  applyTheme(config) {
    const themes = this.assetManager.getThemes();
    const theme = themes[config.theme] || themes.dark;
    Object.entries(theme).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'name') {
        document.documentElement.style.setProperty(`--${key}`, value);
      }
    });
    document.documentElement.style.setProperty('--font-size', `${config.fontSize || 18}px`);
    document.documentElement.style.setProperty('--line-height', String(config.lineHeight || 1.8));
  }

  /**
   * 渲染最近书库。
   * @param {Record<string, any>[]} library 书库集合。
   * @returns {void}
   */
  renderLibrary(library) {
    this.libraryList.innerHTML = `<div class="small">最近阅读 ${library.length} 本</div>`;
    library.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = [
        `<strong>${item.title}</strong>`,
        `<div class="small">${item.author} · ${item.type.toUpperCase()}</div>`
      ].join('');
      this.libraryList.appendChild(card);
    });
  }

  /**
   * 渲染目录。
   * @param {{label:string,target:string|number}[]} toc 目录集合。
   * @returns {void}
   */
  renderToc(toc) {
    this.tocList.innerHTML = '<div class="small">目录导航</div>';
    toc.slice(0, 16).forEach((item) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'link-button';
      button.textContent = item.label;
      button.addEventListener('click', () => {
        if (typeof item.target === 'number') {
          this.eventBus.emit(EVENTS.JUMP_TO, { index: item.target });
          return;
        }
        this.eventBus.emit(EVENTS.JUMP_TO, { location: item.target });
      });
      this.tocList.appendChild(button);
    });
  }

  /**
   * 渲染书签列表。
   * @param {Record<string, any>[]} bookmarks 书签集合。
   * @returns {void}
   */
  renderBookmarks(bookmarks) {
    this.bookmarkList.innerHTML = '<div class="small">书签</div>';
    bookmarks.forEach((item) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button';
      button.textContent = item.label;
      button.addEventListener('click', () => {
        if (typeof item.location === 'string') {
          this.eventBus.emit(EVENTS.JUMP_TO, { location: item.location });
          return;
        }
        this.eventBus.emit(EVENTS.JUMP_TO, { index: item.index });
      });
      this.bookmarkList.appendChild(button);
    });
  }

  /**
   * 渲染笔记列表。
   * @param {Record<string, any>[]} notes 笔记集合。
   * @returns {void}
   */
  renderNotes(notes) {
    this.noteList.innerHTML = '<div class="small">笔记</div>';
    notes.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<div>${item.text}</div><div class="small">${item.createdAt}</div>`;
      this.noteList.appendChild(card);
    });
  }

  /**
   * 渲染元数据。
   * @param {Record<string, any>|null} book 当前书籍。
   * @param {Record<string, any>} progress 进度对象。
   * @returns {void}
   */
  renderMeta(book, progress = {}) {
    if (!book) {
      this.readerMeta.innerHTML = '<div class="small">导入一本书后开始阅读</div>';
      this.subtitleText.setText('等待导入本地书籍');
      return;
    }
    this.subtitleText.setText(`${book.author} · ${book.type.toUpperCase()}`);
    this.readerMeta.innerHTML = [
      `<h2 class="meta-title">${book.title}</h2>`,
      `<p class="meta-subtitle">${book.author}</p>`,
      `<div class="small">已定位到 ${progress.location || `段落 ${String((progress.index || 0) + 1)}`}</div>`
    ].join('');
  }

  /**
   * 渲染文本型书籍。
   * @param {Record<string, any>} book 当前书籍。
   * @param {string} searchTerm 搜索词。
   * @param {Record<string, any>|null} jump 跳转指令。
   * @returns {void}
   */
  renderText(book, searchTerm, jump) {
    this.epubHost.classList.add('hidden');
    this.textHost.classList.remove('hidden');
    if (this.rendition?.destroy) {
      this.rendition.destroy();
      this.rendition = null;
      this.renderedBookId = '';
    }
    this.textHost.innerHTML = '';
    if (!book?.sections?.length) {
      this.textHost.innerHTML = '<div class="small">当前书籍暂无可展示内容</div>';
      return;
    }
    book.sections.forEach((section) => {
      const block = document.createElement('section');
      block.id = `section-${section.index}`;
      block.innerHTML = `<h3>${section.title}</h3><div>${highlightText(section.content, searchTerm)}</div>`;
      this.textHost.appendChild(block);
    });
    if (jump && typeof jump.index === 'number') {
      document.getElementById(`section-${jump.index}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      const percent = jump.index / Math.max(book.sections.length - 1, 1);
      this.eventBus.emit(EVENTS.PROGRESS, {
        index: jump.index,
        percent,
        location: `段落 ${jump.index + 1}`
      });
    }
  }

  /**
   * 渲染 EPUB 书籍。
   * @param {Record<string, any>} book 当前书籍。
   * @param {Record<string, any>} progress 进度对象。
   * @param {Record<string, any>|null} jump 跳转指令。
   * @returns {Promise<void>} 异步渲染结果。
   */
  async renderEpub(book, progress, jump) {
    this.textHost.classList.add('hidden');
    this.epubHost.classList.remove('hidden');
    if (!this.rendition || this.renderedBookId !== book.id) {
      if (this.rendition?.destroy) {
        this.rendition.destroy();
      }
      this.epubHost.innerHTML = '';
      this.rendition = book.book.renderTo(this.epubHost, {
        width: '100%',
        height: '760px',
        flow: 'paginated'
      });
      this.renderedBookId = book.id;
      this.rendition.on('relocated', (location) => {
        const cfi = location.start.cfi;
        const percent = book.book.locations.percentageFromCfi(cfi) || 0;
        this.eventBus.emit(EVENTS.PROGRESS, { location: cfi, percent });
      });
    }
    const target = jump?.location || progress.location || undefined;
    await this.rendition.display(target);
  }

  /**
   * 获取当前锚点。
   * @returns {string|number|null} 当前阅读锚点。
   */
  getAnchor() {
    if (this.currentBook?.type === 'epub' && this.rendition?.currentLocation()) {
      return this.rendition.currentLocation().start.cfi;
    }
    return null;
  }
}