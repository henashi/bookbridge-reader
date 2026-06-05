/*
 * 文件名: utils/logger.js
 * 功能描述: 提供统一日志记录器，输出信息、警告与错误日志。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 创建日志记录器。
 * @param {string} scope 日志作用域。
 * @returns {{info: Function, warn: Function, error: Function}} 日志对象。
 */
export function createLogger(scope) {
  const prefix = `[${scope}]`;
  return {
    info(message, details = {}) {
      console.info(prefix, message, details);
    },
    warn(message, details = {}) {
      console.warn(prefix, message, details);
    },
    error(message, error = null) {
      console.error(prefix, message, error);
    }
  };
}