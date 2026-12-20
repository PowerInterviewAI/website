import type { Pricing } from '../en/pricing';

export const pricing: Pricing = {
  eyebrow: '价格',
  title: '免费体验 15 分钟，订阅后不限时长',
  description:
    '先用 Lite 模型免费体验全部功能 15 分钟。需要更多时，订阅即可在 Max 模型上不限次数地使用实时面试和模拟面试——每月 {monthly}，按年付费低至每月 {yearly}。',
  monthNoun: { one: '个月', other: '个月' },
  coinsBadge: '仅支持加密货币——无需银行卡、PayPal 或银行账户信息',

  billing: {
    title: '计费方式',
    free: '免费的 15 分钟',
    freeText: '实时会话和模拟会话都按分钟扣除时长。用完后会话即停止，模拟面试仍会给出报告。',
    paid: '订阅',
    paidText:
      '用加密货币一次性支付一个月、一个季度或一年的费用。不会自动续费：可随时再购买一张通行证，其时长会累加到当前到期日之后。',
  },

  plans: {
    free: '体验全部功能',
    monthly: '适合即将到来的面试',
    quarterly: '适合积极求职',
    yearly: '适合较长的求职周期',
  },
  included: { every: '所有套餐均包含', paid: '任一付费套餐包含' },
  popular: '推荐',
  save: '节省 {percent}%',
  planNames: { free: '免费', monthly: '月度', quarterly: '季度', yearly: '年度' },
  perMonth: '/ 月',
  freeLine: '15 分钟面试时长，仅限一次',
  billedAs: '一次性支付 {price}，可用 {months} {monthNoun}',
  features: {
    suggestions: '实时建议和按需建议',
    mock: '带评分报告的模拟面试',
    freeModel: 'Lite 模型',
    sotaModel: 'Max 模型，几乎没有速率限制',
    oneHour: '15 分钟面试时长',
    unlimited: '面试时长不限',
    noRenewal: '不自动续费',
  },
  startFree: '免费开始',
};
