/*
 * 文件名: core/app.js
 * 功能描述: 初始化配置、核心模块、服务层和 UI 层，并启动阅读器应用。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import { Settings } from '../config/settings.js';
import { AssetManager, SoundManager, SpriteManager } from '../resources/index.js';
import { ConfigModel, DataModel, StateModel } from '../models/index.js';
import { BusinessService, DataService, StateService } from '../services/index.js';
import { AppView } from '../ui/app.js';
import { EventBus } from './eventBus.js';
import { InputHandler } from './inputHandler.js';
import { StateMachine } from './stateMachine.js';
import { FrameTimer } from './timer.js';
import { EVENTS } from '../config/constants.js';
import { createLogger } from '../utils/logger.js';

const logger = createLogger('DesktopReaderApp');

/**
 * 桌面阅读器应用主类。
 */
export class DesktopReaderApp {
  /**
   * @param {HTMLElement} root 根节点。
   */
  constructor(root) {
    this.root = root;
    this.eventBus = new EventBus();
    this.settings = new Settings();
    this.stateMachine = new StateMachine();
    this.dataModel = new DataModel();
    this.stateModel = new StateModel();
    this.configModel = new ConfigModel(this.settings);
    this.assetManager = new AssetManager();
    this.soundManager = new SoundManager();
    this.spriteManager = new SpriteManager();
    this.dataService = new DataService(this.eventBus);
    this.stateService = new StateService(this.eventBus, this.stateMachine, this.stateModel, this.configModel);
    this.businessService = new BusinessService(
      this.eventBus,
      this.dataService,
      this.stateService,
      this.dataModel,
      this.stateModel,
      this.configModel,
      this.soundManager
    );
    this.appView = new AppView(this.root, this.eventBus, this.assetManager, this.spriteManager);
    this.inputHandler = new InputHandler(this.eventBus);
    this.timer = new FrameTimer((delta) => {
      if (delta > 0 && delta < 2000) {
        logger.info('界面心跳', { delta: Math.round(delta) });
      }
    });
  }

  /**
   * 启动应用。
   * @returns {Promise<void>} 异步启动结果。
   */
  async start() {
    this.appView.mount();
    this.inputHandler.bind(document);
    this.businessService.bind();
    this.eventBus.on(EVENTS.CONTENT_READY, async (snapshot) => {
      await this.appView.sync(snapshot);
    });
    this.businessService.bootstrap();
    this.timer.start();
  }
}