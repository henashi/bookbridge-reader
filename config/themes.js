/*
 * 文件名: config/themes.js
 * 功能描述: 定义浅色、深色和护眼三套阅读主题。
 * 作者: Trae AI
 * 创建时间: 2026-06-04
 */

export const THEMES = {
  dark: {
    id: 'dark',
    name: '深空黑',
    surface: '#111827',
    panel: '#1f2937',
    text: '#f3f4f6',
    muted: '#94a3b8',
    accent: '#60a5fa'
  },
  light: {
    id: 'light',
    name: '纸张白',
    surface: '#f8fafc',
    panel: '#ffffff',
    text: '#0f172a',
    muted: '#475569',
    accent: '#2563eb'
  },
  sepia: {
    id: 'sepia',
    name: '护眼棕',
    surface: '#f5efe3',
    panel: '#f9f4ea',
    text: '#4b3621',
    muted: '#7c6242',
    accent: '#b7791f'
  }
};