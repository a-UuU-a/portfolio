# UuU's Portfolio

トップページは `/` がJA版、`/en/` がEN版です。ヘッダーの「JA / EN」で切り替えられます。

本文やUIの文言は `lib/portfolio-i18n.ts`、経歴・実績・作品は `lib/portfolio-data.ts` で管理します。JA版は元の英語・日本語が混在した文章を保持し、EN版に英訳を用意します。年月・リンク・実績の並び順は日英共通とし、翻訳する文章は `{ ja: "…", en: "…" }` で記述します。日本語の論文・記事は原題を保持し、英語版では `in Japanese` と表示します。

実績は `Awards`（受賞・入選）、`Selected Programs`（プログラム採択）、`Service`（学生委員・ボランティア・スタッフ）に分けています。

[lib/portfolio-data.ts](lib/portfolio-data.ts) の各論文・作品・受賞などに `tags: ["AmbiXR"]` のように直接タグを書きます。同じタグを持つ項目が扇に表示されます。扇の下段をタイトルとは別の文言にする場合は、その項目に `relatedLabel` を指定します。日英で異なる文言には `{ ja: "…", en: "…" }` を使います。

`npm test` で全テストを実行できます。CV・写真データの生成、地図やキャラクターの基本動作を検証し、アニメーションの細かな数値や見た目に依存するテストは省いています。

英語の研究用CVはTypstで作成し、ホームページのヘッダーとAboutからPDFを開けます。実績はWebサイトと共通のデータから読み込み、`npm run cv` で更新します。初回の準備・編集方法は [cv/README.md](cv/README.md) を参照してください。PDFはリポジトリに同梱し、GitHub ActionsでのCV生成は行いません。

`components/Portfolio.tsx` は日英共通です。`app/(ja)` と `app/(en)` は言語ごとのHTML設定を持つルートグループで、既存の `/blog/` と `/ando/` は日本語ページとして残しています。両言語ともビルド時に静的出力されます。

GitHub Pagesの公開パスは `NEXT_PUBLIC_BASE_PATH=/portfolio` で設定します。正規URLの既定ホストは `https://a-uuu-a.github.io` です。独自ドメインへ移す場合は `NEXT_PUBLIC_SITE_URL` で変更できます。

### NotowaからBlogに掲載する

BlogはNotowaでPortfolio Blogへの掲載を選んだ記事から生成します。WorkflowのActions variablesに `NOTOWA_BLOG_ORIGIN` を、Actions secretsに `NOTOWA_PORTFOLIO_FEED_TOKEN` を登録してください。本番ビルドには両方の設定が必要です。配備直前に取得した記事の世代を照合し、配備に成功した世代をNotowaへ通知します。

Notowaから掲載した記事では `table:` の表と `code:` のシンタックスハイライトを表示します。`code:p5.js` は記事上で実行・停止でき、p5.js本体は実行ボタンを押したときに読み込みます。Blog一覧や関連ページのカードでは静止画のサムネイルを使います。

ローカル確認は、検証用Notowaとフィードファイルを指定して行います。

```sh
export NOTOWA_BLOG_FEED_FILE=/tmp/notowa-blog-preview.json
node scripts/notowa-blog.mjs download
npm run build
```

`download` は環境変数の `NOTOWA_BLOG_ORIGIN` と `NOTOWA_PORTFOLIO_FEED_TOKEN` を使います。本番Workflowの手動配備は **Actions → Deploy to GitHub Pages → Run workflow → main** です。開発ブランチではビルドだけ実行されます。`verify_notowa_feed` を選ぶと、接続設定済みのNotowaから記事を取得してビルドできます。合成記事を使った表示確認は、検証用のNotowaからローカルで行えます。

安藤忠雄建築の写真ビューアは `/ando` にあります。Works の Ando Atlas カードから開けます。

写真の追加方法: [public/photos/ando/README.md](public/photos/ando/README.md)

`npm run dev` / `npm run build` で写真フォルダを自動スキャンします。

ローカルで確認するには `npm run dev` を実行し、`http://localhost:3000/ando` を開きます。
