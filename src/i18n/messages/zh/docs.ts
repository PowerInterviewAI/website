import type { Docs } from '../en/docs';

export const docs: Docs = {
  breadcrumb: {
    label: '面包屑导航',
    home: '首页',
    documentation: '文档',
    notFound: '未找到',
  },
  sidebar: {
    documentation: '文档',
    all: '全部文档',
    menu: '文档菜单',
    menuDialog: '文档菜单',
    close: '关闭文档菜单',
    groups: { start: '快速入门', use: '使用应用', reference: '参考与帮助' },
  },
  /** Short names for the sidebar and the pager, by slug (src/lib/docs.ts GROUPS). */
  pages: {
    introduction: '简介',
    'video-tutorials': '视频教程',
    installation: '安装',
    'mock-interview': '模拟面试',
    'live-interview': '实时面试',
    'best-practices': '最佳实践',
    'how-it-works': '工作原理',
    troubleshooting: '故障排除',
  },
  search: {
    open: '搜索文档',
    placeholder: '搜索指南、快捷键或错误',
    close: '关闭搜索',
    all: '全部指南',
    results: '搜索结果',
    empty: '没有找到“{query}”的结果',
    emptyHint: '请尝试更短的词，或直接联系我们。',
    failed: '搜索加载失败。请检查网络连接后重试。',
  },
  toc: '本页内容',
  code: { copy: '复制代码', copied: '已复制' },
  help: {
    updated: '最后更新：{date}',
    title: '仍未解决？',
    body: '告诉我们遇到了什么情况以及你使用的版本，我们会帮你解决。',
    email: '发邮件给支持团队',
    discord: '在 Discord 提问',
  },
  pager: {
    label: '文档分页',
    previous: '上一篇',
    next: '下一篇',
    backToAll: '返回全部文档',
  },
  index: {
    title: '文档',
    description: '安装应用、开始模拟面试、使用实时帮助，并解决使用中遇到的各种问题。',
    popular: '常见问题',
  },
  notFound: {
    heading: '文档中没有这个页面',
    body: '你要找的指南不存在或已被重命名。请从文档目录开始，或从下面挑一篇看看。',
    all: '全部文档',
    home: '返回首页',
  },
  linkToSection: '链接到本节',
  image: {
    enlarge: '放大图片',
    enlargeNamed: '放大图片：{alt}',
    preview: '图片预览',
    previewNamed: '图片预览：{alt}',
    close: '关闭预览',
  },
};
