/*
 * 文件名: tests/testServices.js
 * 功能描述: 覆盖服务层状态同步和业务编排测试。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { EventBus } from '../core/eventBus.js';
import { StateMachine } from '../core/stateMachine.js';
import { ConfigModel } from '../models/configModel.js';
import { DataModel } from '../models/dataModel.js';
import { StateModel } from '../models/stateModel.js';
import { BusinessService } from '../services/businessService.js';
import { StateService } from '../services/stateService.js';

test('StateService 应更新状态与消息', () => {
  const eventBus = new EventBus();
  const stateService = new StateService(
    eventBus,
    new StateMachine(),
    new StateModel(),
    new ConfigModel({ theme: 'dark', fontSize: 18, lineHeight: 1.8 })
  );
  stateService.enter('loading', '正在打开');
  assert.equal(stateService.stateModel.status, 'loading');
  assert.equal(stateService.stateModel.message, '正在打开');
});

test('BusinessService 应保存书签与配置', () => {
  const eventBus = new EventBus();
  const dataModel = new DataModel();
  dataModel.setCurrentBook({ id: 'book-1', title: 'Test', author: 'AI', type: 'txt', sections: [{}] });
  const stateModel = new StateModel();
  const configModel = new ConfigModel({ theme: 'dark', fontSize: 18, lineHeight: 1.8 });
  const saved = [];
  const businessService = new BusinessService(
    eventBus,
    {
      loadWorkspace: () => ({ data: {}, config: {} }),
      saveWorkspace: (data, config) => saved.push({ data, config })
    },
    new StateService(eventBus, new StateMachine(), stateModel, configModel),
    dataModel,
    stateModel,
    configModel,
    { playNotice: () => {} }
  );
  businessService.addBookmark();
  businessService.updateConfig({ theme: 'sepia' });
  assert.equal(dataModel.bookmarks['book-1'].length, 1);
  assert.equal(configModel.theme, 'sepia');
  assert.ok(saved.length >= 2);
});