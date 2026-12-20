import type { Docs } from '../en/docs';

export const docs: Docs = {
  breadcrumb: {
    label: 'パンくずリスト',
    home: 'ホーム',
    documentation: 'ドキュメント',
    notFound: '見つかりません',
  },
  sidebar: {
    documentation: 'ドキュメント',
    all: 'すべてのドキュメント',
    menu: 'ドキュメントメニュー',
    menuDialog: 'ドキュメントメニュー',
    close: 'ドキュメントメニューを閉じる',
    groups: { start: 'はじめに', use: 'アプリを使う', reference: 'リファレンスとヘルプ' },
  },
  /** Short names for the sidebar and the pager, by slug (src/lib/docs.ts GROUPS). */
  pages: {
    introduction: 'はじめに',
    'video-tutorials': '動画チュートリアル',
    installation: 'インストール',
    'mock-interview': '模擬面接',
    'live-interview': 'ライブ面接',
    'best-practices': 'ベストプラクティス',
    'how-it-works': '仕組み',
    troubleshooting: 'トラブルシューティング',
  },
  search: {
    open: 'ドキュメントを検索',
    placeholder: 'ガイド、ショートカット、エラーを検索',
    close: '検索を閉じる',
    all: 'すべてのガイド',
    results: '検索結果',
    empty: '「{query}」に一致する結果はありません',
    emptyHint: 'もっと短い言葉で検索するか、直接お問い合わせください。',
    failed: '検索を読み込めませんでした。接続を確認して、もう一度お試しください。',
  },
  toc: 'このページの内容',
  code: { copy: 'コードをコピー', copied: 'コピーしました' },
  help: {
    updated: '最終更新：{date}',
    title: 'まだ解決しませんか？',
    body: '何が起きたかと、お使いのバージョンをお知らせください。解決までお手伝いします。',
    email: 'サポートにメール',
    discord: 'Discord で質問',
  },
  pager: {
    label: 'ドキュメントのページ送り',
    previous: '前へ',
    next: '次へ',
    backToAll: 'すべてのドキュメントに戻る',
  },
  index: {
    title: 'ドキュメント',
    description:
      'アプリのインストールから、模擬面接やライブサポートの使い方、困ったときの解決方法までをまとめています。',
    popular: 'よくある問題',
  },
  notFound: {
    heading: 'このページはドキュメントにありません',
    body: 'お探しのガイドは存在しないか、名前が変更されました。ドキュメントの目次から探すか、以下のガイドをご覧ください。',
    all: 'すべてのドキュメント',
    home: 'ホームに戻る',
  },
  linkToSection: 'このセクションへのリンク',
  image: {
    enlarge: '画像を拡大',
    enlargeNamed: '画像を拡大：{alt}',
    preview: '画像のプレビュー',
    previewNamed: '画像のプレビュー：{alt}',
    close: 'プレビューを閉じる',
  },
};
