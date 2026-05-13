# LUMIÈRE BEAUTÉ

美容サロンのウェブサイト。WordPress REST API でブログ記事を管理。

## セットアップ

`js/wp-api.js` の1行目を自分のWordPressのURLに変更する：

```js
const WP_API_BASE = 'https://your-wordpress-site.com/wp-json/wp/v2';
```

## ページ構成

| ファイル | 内容 |
|---|---|
| index.html | トップページ |
| about.html | サロン紹介 |
| menu.html | メニュー・料金 |
| blog.html | ブログ一覧（WordPress連携） |
| blog-post.html | 記事詳細（WordPress連携） |
| contact.html | お問い合わせ・予約フォーム |

## WordPress側の設定

1. WordPressの設定 → パーマリンク を「投稿名」に変更（REST APIを有効化）
2. 必要に応じてCORSプラグインを導入（`WP-CORS` 等）
