## Savly Web (Next.js + Supabase)

Next.js App Router を採用した Savly Web 版のベース実装です。  
iOS / iPadOS 版と Supabase でデータを共有しながら、ブラウザ上でトランザクション入力・可視化を行う PWA をここから構築します。

### 仕様リファレンス
- `../SavlyPWA仕様書.md`
- `../docs/SupabaseSetup.md`

### 技術スタック
- Next.js 16 (App Router / React 19)
- Tailwind CSS v4
- Supabase Auth / Database / Storage / Realtime
- IndexedDB (idb) でのオフラインキュー
- Chart.js + react-chartjs-2
- react-hook-form + zod

## セットアップ
1. ルートで `env.example` をコピーして `.env.local` を作成し、Supabase Dashboard から取得した値を設定します。
   ```bash
   cp env.example .env.local
   ```
2. 依存関係をインストールします。
   ```bash
   npm install
   ```
3. ローカル開発を開始します。
   ```bash
   npm run dev
   ```
4. `http://localhost:3000` を開き、ダッシュボード / 入力フォームが表示されることを確認します。

## ディレクトリ構成ハイライト
- `src/lib/supabase/*` : ブラウザ／サーバー向け Supabase クライアント
- `src/lib/cache/indexed-db.ts` : IndexedDB によるローカルキュー
- `src/lib/sync/offline-sync.ts` : オフライン時の保存＆再同期ロジック
- `src/components/transactions/*` : 入力フォームと最新リスト
- `src/components/dashboard/*` : カテゴリ円グラフ & 予算進捗

## 次の実装ステップ
- Supabase Auth と実ユーザーIDの連携
- Realtime チャンネル購読によるUI更新
- レシート画像アップロード（Storage連携）
- IndexedDB と Service Worker による完全なオフライン体験
- CSV / JSON エクスポート

Pull Request では、上記仕様書を常に参照しながら段階的に機能を追加してください。
