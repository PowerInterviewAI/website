import type { Languages } from '../en/languages';

export const languages: Languages = {
  eyebrow: '支持语言',
  title: '用 {count} {noun}面试',
  titleNoun: { one: '种语言', other: '种语言' },
  description:
    '用你面试时使用的语言练习、获得评分并导出报告。在 {count} 种语言中，AI 面试官可以用其中 {voices} 种语音提问。',
  spokenBadge: '{voices} 种语言由模拟面试官语音提问',
  writtenBadge: '{written} 种语言以文字提问',
  spokenAria: '模拟面试问题以语音朗读',
  writtenAria: '模拟面试问题以文字呈现',
  showWritten: '显示其余 {written} 种语言',
  note: '没有语音的语言同样是完整的模拟面试，并非缩水版：面试官改用文字提问而不是朗读，追问、评分和导出的报告都完全一样。阿拉伯语、希伯来语、波斯语、乌尔都语等从右到左书写的文字，在整个应用中都按从右到左显示。',
  link: '深入了解模拟面试',
};
