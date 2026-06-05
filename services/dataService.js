/*
 * 文件名: services/dataService.js
 * 功能描述: 负责解析 EPUB、TXT、PDF 文件并读写持久化数据。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

import ePub from 'epubjs';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';
import { STORAGE_KEYS } from '../config/constants.js';
import { slugify } from '../utils/helpers.js';
import { StorageAdapter } from '../utils/storage.js';
import { BaseService } from './baseService.js';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

/**
 * 数据服务。
 */
export class DataService extends BaseService {
  /**
   * @param {import('../core/eventBus.js').EventBus} eventBus 事件总线。
   */
  constructor(eventBus) {
    super('DataService', eventBus);
    this.storage = new StorageAdapter();
  }

  /**
   * 解析本地书籍文件。
   * @param {File} file 浏览器文件对象。
   * @returns {Promise<Record<string, any>>} 书籍结构数据。
   */
  async loadBook(file) {
    const extension = file.name.split('.').pop()?.toLowerCase() || '';
    this.logger.info('开始解析书籍', { name: file.name, extension });
    if (extension === 'txt') {
      return this.loadTextBook(file);
    }
    if (extension === 'pdf') {
      return this.loadPdfBook(file);
    }
    if (extension === 'epub') {
      return this.loadEpubBook(file);
    }
    throw new Error(`不支持的文件类型: ${extension}`);
  }

  /**
   * 解析 TXT 文件。
   * @param {File} file 文件对象。
   * @returns {Promise<Record<string, any>>} 解析结果。
   */
  async loadTextBook(file) {
    const text = await file.text();
    const sections = text
      .split(/\n\s*\n/g)
      .map((item) => item.trim())
      .filter(Boolean)
      .reduce((result, paragraph, index) => {
        const groupIndex = Math.floor(index / 8);
        result[groupIndex] = result[groupIndex] || [];
        result[groupIndex].push(paragraph);
        return result;
      }, [])
      .map((group, index) => ({
        index,
        title: `第 ${index + 1} 段`,
        content: group.join('\n\n')
      }));
    return {
      id: slugify(file.name),
      title: file.name.replace(/\.txt$/i, ''),
      author: '本地 TXT 文档',
      type: 'txt',
      sections,
      toc: sections.map((item) => ({ label: item.title, target: item.index })),
      searchCorpus: sections.map((item) => item.content).join('\n')
    };
  }

  /**
   * 解析 PDF 文件为文本段落。
   * @param {File} file 文件对象。
   * @returns {Promise<Record<string, any>>} 解析结果。
   */
  async loadPdfBook(file) {
    const data = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data }).promise;
    const sections = [];
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      const text = content.items.map((item) => item.str).join(' ');
      sections.push({
        index: pageNumber - 1,
        title: `第 ${pageNumber} 页`,
        content: text || '当前页暂无可提取文本。'
      });
    }
    return {
      id: slugify(file.name),
      title: file.name.replace(/\.pdf$/i, ''),
      author: '本地 PDF 文档',
      type: 'pdf',
      sections,
      toc: sections.map((item) => ({ label: item.title, target: item.index })),
      searchCorpus: sections.map((item) => item.content).join('\n')
    };
  }

  /**
   * 解析 EPUB 文件并构建章节索引。
   * @param {File} file 文件对象。
   * @returns {Promise<Record<string, any>>} 解析结果。
   */
  async loadEpubBook(file) {
    const data = await file.arrayBuffer();
    const book = ePub(data);
    await book.ready;
    await book.locations.generate(1000);
    const metadata = await book.loaded.metadata;
    const navigation = await book.loaded.navigation;
    const sections = await Promise.all(
      book.spine.spineItems.slice(0, 24).map(async (item, index) => {
        await item.load(book.load.bind(book));
        const bodyText = item.document?.body?.textContent?.trim() || '';
        item.unload();
        return {
          index,
          title: item.label || `章节 ${index + 1}`,
          content: bodyText.slice(0, 1200)
        };
      })
    );
    return {
      id: metadata.identifier || slugify(file.name),
      title: metadata.title || file.name.replace(/\.epub$/i, ''),
      author: metadata.creator || '未知作者',
      type: 'epub',
      book,
      toc: navigation.toc.map((item) => ({ label: item.label, target: item.href })),
      sections,
      searchCorpus: sections.map((item) => item.content).join('\n')
    };
  }

  /**
   * 读取持久化数据。
   * @returns {{data: Record<string, any>, config: Record<string, any>}} 持久化快照。
   */
  loadWorkspace() {
    return {
      data: this.storage.get(STORAGE_KEYS.DATA, {}),
      config: this.storage.get(STORAGE_KEYS.CONFIG, {})
    };
  }

  /**
   * 保存持久化数据。
   * @param {Record<string, any>} data 数据快照。
   * @param {Record<string, any>} config 配置快照。
   * @returns {void}
   */
  saveWorkspace(data, config) {
    const serializableData = {
      ...data,
      currentBook: data.currentBook
        ? {
            id: data.currentBook.id,
            title: data.currentBook.title,
            author: data.currentBook.author,
            type: data.currentBook.type
          }
        : null,
      library: (data.library || []).map((item) => ({
        id: item.id,
        title: item.title,
        author: item.author,
        type: item.type
      }))
    };
    this.storage.set(STORAGE_KEYS.DATA, serializableData);
    this.storage.set(STORAGE_KEYS.CONFIG, config);
  }
}