/*
 * 文件名: utils/random.js
 * 功能描述: 提供随机数与随机选择工具。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

/**
 * 生成指定区间整数。
 * @param {number} min 最小值。
 * @param {number} max 最大值。
 * @returns {number} 随机整数。
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 从数组中随机取值。
 * @template T
 * @param {T[]} values 候选数组。
 * @returns {T | null} 结果值。
 */
export function pickOne(values) {
  if (!values.length) {
    return null;
  }
  return values[randomInt(0, values.length - 1)];
}