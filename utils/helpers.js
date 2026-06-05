/*
 * 文件名: utils/helpers.js
 * 功能描述: 提供通用辅助函数，包括数值裁剪、格式化和文本处理。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 限制数值范围。
 * @param {number} value 输入值。
 * @param {number} min 最小值。
 * @param {number} max 最大值。
 * @returns {number} 裁剪后的结果。
 */
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * 生成安全标识符。
 * @param {string} value 原始文本。
 * @returns {string} 安全字符串。
 */
export function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-').replace(/^-|-$/g, '');
}

/**
 * 格式化百分比。
 * @param {number} value 百分比值，取值 0 到 1。
 * @returns {string} 百分比字符串。
 */
export function formatPercent(value) {
  return `${Math.round(clamp(value, 0, 1) * 100)}%`;
}

/**
 * 高亮搜索关键字。
 * @param {string} content 原始内容。
 * @param {string} keyword 关键字。
 * @returns {string} 包含高亮标签的 HTML。
 */
export function highlightText(content, keyword) {
  if (!keyword) {
    return content;
  }
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return content.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
}

/**
 * 生成随机标识。
 * @param {string} prefix 前缀。
 * @returns {string} 唯一标识。
 */
export function createId(prefix = 'id') {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}