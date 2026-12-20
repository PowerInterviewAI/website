import type { Pricing } from '../en/pricing';

export const pricing: Pricing = {
  eyebrow: '料金',
  title: '最初の 15 分は無料、その後は無制限',
  description:
    'まずは Lite モデルで、すべての機能を 15 分間無料でお試しください。もっと使いたくなったら、サブスクリプションで Max モデルのライブ面接と模擬面接が無制限に。月額 {monthly}、年払いなら月あたり {yearly} です。',
  monthNoun: { one: 'か月', other: 'か月' },
  coinsBadge: '暗号資産のみ。カード、PayPal、銀行口座の情報は不要',

  billing: {
    title: 'お支払いのしくみ',
    free: '無料の 15 分',
    freeText:
      'ライブ面接と模擬面接で、分単位で消費されます。なくなるとセッションは終了しますが、模擬面接のレポートは受け取れます。',
    paid: 'サブスクリプション',
    paidText:
      '1 か月、3 か月、1 年分を暗号資産で一括払い。自動更新はありません。追加のパスはいつでも購入でき、その期間は現在の終了日のあとに加算されます。',
  },

  plans: {
    free: 'すべての機能を試せる',
    monthly: '面接が近い方に',
    quarterly: '本格的な転職活動に',
    yearly: '長期の転職活動に',
  },
  included: { every: 'すべてのプランに含まれるもの', paid: '有料プランなら' },
  popular: 'おすすめ',
  save: '{percent}% お得',
  planNames: { free: '無料', monthly: '1 か月', quarterly: '3 か月', yearly: '1 年' },
  perMonth: '/ 月',
  freeLine: '面接 15 分（1 回のみ）',
  billedAs: '{months} {monthNoun}分を {price} で一括払い',
  features: {
    suggestions: 'ライブ提案とオンデマンド提案',
    mock: '採点レポート付きの模擬面接',
    freeModel: 'Lite モデル',
    sotaModel: 'Max モデル、実質的に利用制限なし',
    oneHour: '面接時間 15 分',
    unlimited: '面接時間無制限',
    noRenewal: '自動更新なし',
  },
  startFree: '無料で始める',
};
