# Savly アプリMVP仕様（Money + Simply = シンプル家計簿アプリ）

**キャッチコピー**: 「シンプルに、お金を守る。」

## アーキテクチャ方針

**offsubとは異なる方針**: 
- offsubは個人のサブスク管理で**オフライン完結型**が適切
- Savlyは**家計簿アプリ**として、以下を重視：
  - **リアルタイム共有**（家族・複数デバイス間での同期）
  - **マルチプラットフォーム**（iOS / iPadOS / Web）
  - **オフライン対応**（ローカルキャッシュで動作、接続時に同期）

## 要素内容

| 項目 | 内容 |
|------|------|
| **アプリ名** | Savly |
| **プラットフォーム** | iOS / iPadOS / Web（PWA） |
| **データベース** | Supabase（PostgreSQL + Realtime） |
| **認証** | Supabase Auth（メール/パスワード、OAuth対応） |
| **ストレージ** | Supabase Storage（レシート写真保存） |
| **テーブル** | `transactions` { id, user_id, date, amount, category, description, receipt_url, created_at, updated_at } |
| **カテゴリ** | 初期10種（食費、交通費、娯楽、光熱費、医療、服飾、通信、貯蓄、収入、その他） |
| **フォーム** | クイック入力（金額、カテゴリ、日付、メモ）＋レシート写真アップロード |
| **ダッシュボード** | 月次円グラフ（Chart.js）＋予算進捗バー |
| **通知** | 条件: `amount > budget[category]` → プッシュ通知（Web）/ ローカル通知（iOS） |
| **データ保存** | Supabase + ローカルキャッシュ（IndexedDB / Core Data） |
| **同期方式** | リアルタイム同期（Supabase Realtime） |
| **エクスポート** | CSV / JSON ダウンロード |
| **オフライン対応** | ローカルキャッシュで動作、接続時に自動同期 |
| **PWA** | Web版はインストール可能、ホーム画面アイコン |

## 技術スタック

### Web版（PWA）
| 項目 | 技術 |
|------|------|
| **フレームワーク** | React 18 + TypeScript |
| **ビルドツール** | Vite |
| **スタイリング** | Tailwind CSS |
| **UIコンポーネント** | shadcn/ui (Radix UI ベース) |
| **チャート** | Chart.js または Recharts |
| **フォーム管理** | react-hook-form |
| **バックエンド** | Supabase（PostgreSQL + Realtime + Storage + Auth） |
| **ローカルキャッシュ** | IndexedDB（オフライン対応） |
| **日付処理** | react-day-picker |
| **アイコン** | lucide-react |

### iOS / iPadOS版
| 項目 | 技術 |
|------|------|
| **フレームワーク** | SwiftUI |
| **チャート** | Swift Charts（iOS 16+） |
| **バックエンド** | Supabase Swift Client |
| **ローカルキャッシュ** | Core Data または SwiftData（オフライン対応） |
| **認証** | Supabase Auth |
| **ストレージ** | Supabase Storage（レシート写真） |
| **通知** | UserNotifications |
| **画像選択** | PHPickerViewController / UIImagePickerController |
| **共有機能** | UIActivityViewController（ShareSheet） |
| **最小対応バージョン** | iOS 17.0+ / iPadOS 17.0+ |

## データモデル

### Supabase データベーススキーマ

#### `transactions` テーブル
```sql
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  category VARCHAR(50) NOT NULL,
  description TEXT,
  receipt_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_date ON transactions(date);
CREATE INDEX idx_transactions_category ON transactions(category);
```

#### `budgets` テーブル
```sql
CREATE TABLE budgets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  category VARCHAR(50) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  month DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, category, month)
);

CREATE INDEX idx_budgets_user_id ON budgets(user_id);
```

#### Row Level Security (RLS)
```sql
-- transactions
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own transactions"
  ON transactions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own transactions"
  ON transactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own transactions"
  ON transactions FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own transactions"
  ON transactions FOR DELETE
  USING (auth.uid() = user_id);

-- budgets（同様にRLSを設定）
```

#### Storage Bucket（レシート写真）
```sql
-- receipts バケットを作成
-- RLS設定: ユーザーは自分のファイルのみアクセス可能
```

### ローカルキャッシュ（Web版: IndexedDB）
```typescript
interface CachedTransaction {
  id: string;
  userId: string;
  date: string;
  amount: number;
  category: string;
  description?: string;
  receiptUrl?: string;
  createdAt: string;
  updatedAt: string;
  synced: boolean; // 同期フラグ
}
```

### ローカルキャッシュ（iOS版: Core Data / SwiftData）
```swift
@Model
class Transaction {
    var id: UUID
    var userId: UUID
    var date: Date
    var amount: Double
    var category: String
    var description: String?
    var receiptURL: String?
    var createdAt: Date
    var updatedAt: Date
    var synced: Bool // 同期フラグ
}
```

## 参考プロジェクト: offsub-master

### 転用可能な要素

#### ✅ ほぼそのまま転用可能
1. **UIコンポーネント**
   - shadcn/uiコンポーネント一式（Button, Dialog, Input, Select, Progress, Card等）
   - ダークモード対応
   - レスポンシブデザイン
   - モバイル最適化

2. **チャート機能**
   - Rechartsを使用した円グラフ実装
   - レスポンシブ対応
   - カスタムツールチップ・凡例

3. **プロジェクト構造**
   - Vite設定
   - TypeScript設定
   - ディレクトリ構成（components, lib, public等）

4. **PWAの基本構造（Web版）**
   - manifest.json設定
   - PWAインストール機能（beforeinstallprompt ハンドリング）

### 変更・追加が必要な要素

#### 🔄 データ管理の大幅変更
- **offsub**: IndexedDBのみ（ローカル完結）
- **Savly**: Supabase + ローカルキャッシュ（IndexedDB / Core Data）
- **認証システム**: Supabase Authの実装
- **リアルタイム同期**: Supabase Realtimeの実装
- **ストレージ**: Supabase Storageへのレシート写真アップロード

#### 🆕 新規実装が必要
1. **認証機能**
   - サインアップ / ログイン / ログアウト
   - セッション管理
   - パスワードリセット
   - OAuth連携（Google, Apple等）

2. **Supabaseクライアント統合**
   - Supabaseクライアント初期化
   - リアルタイム購読（`subscribe`）
   - オフライン/オンライン検知
   - 自動同期ロジック

3. **レシート写真アップロード機能**
   - Supabase Storageへのアップロード
   - 画像圧縮・リサイズ
   - プレビュー機能
   - 削除時のStorageからも削除

4. **予算管理機能**
   - `budgets`テーブルへのCRUD操作
   - カテゴリごとの予算設定
   - 予算進捗バーの表示
   - 予算超過判定ロジック

5. **通知ロジック**
   - Web: Supabase Edge Functions + プッシュ通知
   - iOS: ローカル通知（UserNotifications）
   - 予算超過時の通知送信

6. **エクスポート機能**
   - CSV出力（Supabaseから取得したデータを変換）
   - JSON出力（Supabaseから取得したデータをダウンロード）

7. **オフライン対応**
   - ローカルキャッシュへの保存（IndexedDB / Core Data）
   - オフライン時の動作
   - 接続復帰時の自動同期
   - 競合解決ロジック

8. **フォーム変更**
   - offsub: ジャンル→サービス→プランの段階選択
   - Savly: 金額、カテゴリ、日付、メモ、レシートの直接入力

9. **ダッシュボード**
   - offsub: 月額・年額合計表示
   - Savly: 月次円グラフ（カテゴリ別）＋予算進捗バー
   - リアルタイム更新（Supabase Realtime）

### 実装方針（Web版）

1. **ベースプロジェクトのコピー**
   - offsub-masterのプロジェクト構造をコピー
   - Supabaseクライアントライブラリを追加（`@supabase/supabase-js`）

2. **段階的な変更**
   - Step 1: Supabaseプロジェクト設定（データベース、認証、ストレージ）
   - Step 2: Supabaseクライアント初期化と認証機能実装
   - Step 3: データモデル変更（Subscription → Transaction）
   - Step 4: SupabaseとのCRUD操作実装（リアルタイム購読含む）
   - Step 5: ローカルキャッシュ（IndexedDB）実装とオフライン対応
   - Step 6: レシート写真アップロード機能（Supabase Storage）
   - Step 7: 予算管理機能の追加
   - Step 8: 通知ロジックの実装
   - Step 9: エクスポート機能の追加
   - Step 10: ダッシュボードの再実装（リアルタイム更新）

3. **再利用するファイル**
   - `src/components/ui/*` - UIコンポーネント（そのまま使用可能）
   - `vite.config.ts` - ビルド設定（そのまま使用可能）
   - `tsconfig.json` - TypeScript設定（そのまま使用可能）

4. **新規作成が必要なファイル**
   - `src/lib/supabase.ts` - Supabaseクライアント初期化
   - `src/lib/auth.ts` - 認証機能
   - `src/lib/db.ts` - SupabaseとのCRUD操作
   - `src/lib/cache.ts` - ローカルキャッシュ（IndexedDB）管理
   - `src/lib/sync.ts` - 同期ロジック
   - `src/lib/storage.ts` - Supabase Storage操作
   - `src/components/TransactionForm.tsx` - Transaction入力フォーム
   - `src/components/TransactionCard.tsx` - Transaction表示カード
   - `src/components/CategoryChart.tsx` - カテゴリ別円グラフ

## 開発ロードマップ

### 推奨される開発順序

**まずSupabaseから始めるのがベスト** ✅

#### 理由
1. **バックエンドが確定してからフロントエンドを実装**
   - データモデルが確定しないとフロントエンドの実装が進められない
   - Supabaseの設定が完了すれば、フロントエンドとiOS版の両方で同じAPIを使用できる
   - データベーススキーマを先に設計することで、後から変更するコストを削減

2. **テストが容易**
   - Supabaseのダッシュボードから直接データを投入・確認できる
   - フロントエンド実装前にデータ構造を検証できる

3. **並行開発が可能**
   - Supabaseの設定が完了すれば、Web版とiOS版を並行して開発可能

#### 具体的な開始手順
1. **Supabaseプロジェクト作成・設定**（最初）
2. **データベーススキーマ作成・テスト**
3. **認証・ストレージ設定**
4. **フロントエンド（Web版）開発**
5. **iOS版開発**（Web版と並行可能）

### Phase 1: Supabase基盤構築（最初に実施）

#### Step 1: Supabaseプロジェクト作成
1. **Supabaseアカウント作成・プロジェクト作成**
   - https://supabase.com でアカウント作成
   - 新規プロジェクト作成（データベース、リージョン選択）

2. **環境変数の取得**
   - Project Settings → API から以下を取得：
     - `SUPABASE_URL`
     - `SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`（管理用、サーバーサイドのみ使用）

#### Step 2: データベーススキーマ作成
1. **SQL Editorでスキーマ実行**
   - `transactions`テーブル作成
   - `budgets`テーブル作成
   - インデックス作成
   - Row Level Security (RLS) ポリシー設定

2. **動作確認**
   - Table Editorでデータ挿入・取得をテスト
   - RLSが正しく動作することを確認

#### Step 3: Storage設定
1. **Storage Bucket作成**
   - `receipts`バケット作成
   - RLSポリシー設定（ユーザーは自分のファイルのみアクセス可能）
   - ファイルサイズ制限設定（例: 5MB）

2. **動作確認**
   - テスト用画像のアップロード・ダウンロードをテスト

#### Step 4: 認証設定
1. **Supabase Auth設定**
   - Email認証を有効化
   - パスワードポリシー設定
   - OAuthプロバイダー設定（必要に応じてGoogle、Apple等）

2. **動作確認**
   - Supabase DashboardのAuthenticationでユーザー作成をテスト

#### Step 5: Realtime設定
1. **Realtime有効化**
   - `transactions`テーブルのRealtimeを有効化
   - `budgets`テーブルのRealtimeを有効化（必要に応じて）

2. **動作確認**
   - Supabase DashboardのRealtime Inspectorで変更を監視

### Phase 2: Web版（PWA）開発

#### Step 1: プロジェクト初期化
1. **ベースプロジェクトのコピー**
   - offsub-masterをベースにプロジェクトコピー
   - プロジェクト名を`Savly`に変更

2. **依存関係の追加**
   ```bash
   npm install @supabase/supabase-js
   npm install @supabase/auth-helpers-react  # 認証ヘルパー（必要に応じて）
   ```

3. **環境変数設定**
   - `.env`ファイル作成
   - `VITE_SUPABASE_URL`と`VITE_SUPABASE_ANON_KEY`を設定
   - `.env.example`ファイルを作成（Gitにコミット）
   - `.env`は`.gitignore`に追加

#### Step 2: 認証機能実装
1. **認証UI実装**
   - ログイン / サインアップ画面
   - パスワードリセット画面
   - セッション管理

2. **認証ロジック**
   - Supabase Auth統合
   - ルーティング保護（未認証時のリダイレクト）

#### Step 3: データ管理実装
1. **Supabase CRUD操作**
   - TransactionのCRUD操作
   - リアルタイム購読（`subscribe`）
   - クエリ最適化（フィルタ、ソート、ページネーション）

2. **ローカルキャッシュ**
   - IndexedDB実装
   - オフライン時の動作
   - 接続復帰時の自動同期

#### Step 4: コア機能実装
1. **トランザクション管理**
   - 追加 / 編集 / 削除
   - カテゴリ管理（10種類）
   - 日付フィルタリング

2. **レシート写真**
   - Supabase Storageへのアップロード
   - 画像圧縮・リサイズ
   - プレビュー機能

#### Step 5: 高度な機能
1. **予算管理**
   - カテゴリごとの予算設定
   - 予算進捗計算
   - 予算進捗バー表示

2. **通知機能**
   - 予算超過時の通知
   - プッシュ通知（Supabase Edge Functions + Service Worker）

3. **エクスポート機能**
   - CSV出力
   - JSON出力

4. **ダッシュボード**
   - 月次円グラフ（カテゴリ別）
   - 予算進捗バー
   - リアルタイム更新

### Phase 3: iOS / iPadOS版開発

#### Step 1: 基盤構築
1. **プロジェクト初期化**
   - offsub nativeをベースにプロジェクトコピー
   - プロジェクト名を`Savly`に変更
   - Bundle Identifier変更（`com.savly.ios`）

2. **依存関係の追加**
   - Supabase Swift Client追加（SPMまたはCocoaPods）
   ```swift
   // Package.swift または XcodeのPackage Dependencies
   .package(url: "https://github.com/supabase/supabase-swift.git", from: "2.0.0")
   ```

3. **Supabase統合**
   - Supabaseクライアント初期化（環境変数またはConfig.plistに設定）
   - Phase 1で設定したSupabaseプロジェクトの環境変数を使用
   - 認証機能統合

#### Step 2: データ管理実装
1. **Supabase CRUD操作**
   - TransactionのCRUD操作
   - リアルタイム購読

2. **ローカルキャッシュ**
   - Core Data または SwiftData実装
   - オフライン時の動作
   - 自動同期ロジック

#### Step 3: コア機能実装
1. **トランザクション管理**
   - SwiftUIフォーム実装
   - カテゴリ選択
   - 日付選択（DatePicker）

2. **レシート写真**
   - PHPickerViewController統合
   - Supabase Storageへのアップロード
   - AsyncImageでプレビュー

3. **予算管理**
   - BudgetStore実装
   - 予算進捗バー表示

4. **通知機能**
   - UserNotifications統合
   - 予算超過時のローカル通知

5. **エクスポート機能**
   - ShareSheet（UIActivityViewController）でCSV/JSON共有

6. **ダッシュボード**
   - Swift Chartsで円グラフ
   - 予算進捗バー
   - リアルタイム更新

### Phase 4: 最適化・拡張

1. **パフォーマンス最適化**
   - クエリ最適化
   - 画像の遅延読み込み
   - キャッシュ戦略の最適化

2. **UX改善**
   - オフライン時のユーザー通知
   - 同期状態の表示
   - エラーハンドリング

3. **追加機能**
   - 検索機能
   - フィルタリング機能
   - 統計・レポート機能
   - カテゴリ別の詳細分析

## 参考プロジェクト: offsub native（iOS Swift版）

### 転用可能な要素

#### ✅ ほぼそのまま転用可能
1. **アプリ構造**
   - SwiftUIアプリ構造（`@main`, `App`, `Scene`）
   - 環境オブジェクトの設定（`@EnvironmentObject`）
   - ダークモード対応（`@AppStorage`, `preferredColorScheme`）

2. **状態管理パターン**
   - `@MainActor`を使用したObservableObjectパターン
   - `@Published`によるリアクティブ更新
   - `onChange`による自動処理

3. **通知機能**
   - `UNUserNotificationCenter`によるローカル通知
   - 通知権限リクエスト
   - テスト通知機能
   - （通知スケジュール管理は予算超過時の即時通知に変更）

4. **UIコンポーネント**
   - SwiftUI基本コンポーネント（`NavigationStack`, `ScrollView`, `Toolbar`等）
   - Chartsを使用したグラフ表示
   - シート表示（`.sheet`, `presentationDetents`）
   - 検索機能（`.searchable`）

5. **プロジェクト構造**
   - Models / Stores / Services / Views / Utilities の分離
   - OSLogによるロギング

### 変更・追加が必要な要素

#### 🔄 データ管理の大幅変更
- **offsub native**: JSONファイルベースの永続化（`Application Support`）
- **Savly iOS**: Supabase + ローカルキャッシュ（Core Data / SwiftData）
- **認証システム**: Supabase Authの実装（新規）
- **リアルタイム同期**: Supabase Realtimeの実装（新規）
- **ストレージ**: Supabase Storageへのレシート写真アップロード（新規）

#### 🔄 データモデル変更
- **offsub native**: `Subscription` { id: UUID, genre, service, plan, price, paymentDay, memo, createdAt }
- **Savly iOS**: `Transaction` { id: UUID, userId: UUID, date: Date, amount: Double, category: String, description: String, receiptURL: String?, createdAt: Date, updatedAt: Date }
- Codable準拠は維持（Supabaseとの通信で使用）

#### 🆕 新規実装が必要
1. **認証機能**
   - サインアップ / ログイン / ログアウト画面
   - Supabase Auth統合
   - セッション管理

2. **Supabaseクライアント統合**
   - Supabase Swift Client初期化
   - リアルタイム購読（`subscribe`）
   - オフライン/オンライン検知
   - 自動同期ロジック

3. **レシート写真アップロード機能**
   - `PHPickerViewController`または`UIImagePickerController`を使用
   - Supabase Storageへのアップロード
   - 画像圧縮・リサイズ
   - プレビュー機能（`AsyncImage`）
   - 削除時のStorageからも削除

4. **予算管理機能**
   - `BudgetStore`クラスの作成（`@ObservableObject`）
   - Supabaseの`budgets`テーブルへのCRUD操作
   - カテゴリごとの予算設定
   - 予算進捗計算ロジック
   - 予算進捗バーの表示（`ProgressView`）

5. **通知ロジック**
   - offsub: 支払日が近い時の通知
   - Savly: トランザクション追加時に予算超過をチェック
   - 予算超過時の通知送信（`UNTimeIntervalNotificationTrigger`）

6. **エクスポート機能**
   - CSV出力（Supabaseから取得したデータを変換）
   - JSON出力（Supabaseから取得したデータをエクスポート）
   - `ShareSheet`（`UIActivityViewController`）を使用した共有

7. **オフライン対応**
   - Core Data または SwiftDataによるローカルキャッシュ
   - オフライン時の動作
   - 接続復帰時の自動同期
   - 競合解決ロジック

8. **カテゴリ管理**
   - offsub: 動的なジャンル管理
   - Savly: 10種類の固定カテゴリ（enumまたは配列で定義）
   - カテゴリ選択UI（`Picker`）

9. **フォーム変更**
   - offsub: ジャンル→サービス→プランの段階選択
   - Savly: 金額、カテゴリ、日付、メモ、レシートの直接入力
   - `DatePicker`を使用した日付選択
   - カメラ/フォトライブラリからレシート選択

10. **ダッシュボード**
   - offsub: 月額・年額合計、ジャンル別内訳（棒グラフ）、上位サブスク
   - Savly: 月次円グラフ（カテゴリ別）、予算進捗バー
   - Chartsを使用した円グラフ（`PieChart`）
   - リアルタイム更新（Supabase Realtime）

### 実装方針（iOS / iPadOS版）

1. **ベースプロジェクトのコピー**
   - offsub nativeのプロジェクト構造をコピー
   - Bundle Identifierを変更（`com.offsub.native` → `com.savly.ios`）
   - Supabase Swift Client追加（`supabase-swift`）

2. **段階的な変更**
   - Step 1: Supabaseクライアント初期化と認証機能実装
   - Step 2: データモデル変更（`Subscription` → `Transaction`）
   - Step 3: SupabaseとのCRUD操作実装（リアルタイム購読含む）
   - Step 4: ローカルキャッシュ（Core Data / SwiftData）実装とオフライン対応
   - Step 5: カテゴリ管理の実装（固定10種類）
   - Step 6: レシート写真アップロード機能（Supabase Storage）
   - Step 7: `BudgetStore`の作成と予算管理機能の追加
   - Step 8: 通知ロジックの変更（予算超過通知）
   - Step 9: エクスポート機能の追加（ShareSheet）
   - Step 10: ダッシュボードの再実装（円グラフ＋予算進捗バー、リアルタイム更新）

3. **再利用するファイル**
   - `Utilities/Formatters.swift` - フォーマッター（必要に応じて拡張）
   - 基本的なSwiftUI構造パターン

4. **新規作成・変更が必要なファイル**
   - `Services/SupabaseClient.swift` - Supabaseクライアント初期化（新規）
   - `Services/AuthService.swift` - 認証機能（新規）
   - `Models/Transaction.swift` - Transactionモデル（Subscription.swiftから変更）
   - `Stores/TransactionStore.swift` - Supabase連携のTransactionStore（SubscriptionStore.swiftから変更）
   - `Stores/BudgetStore.swift` - 予算管理Store（新規）
   - `Stores/CacheStore.swift` - ローカルキャッシュ管理（新規）
   - `Services/SyncService.swift` - 同期ロジック（新規）
   - `Services/StorageService.swift` - Supabase Storage操作（新規）
   - `Views/ContentView.swift` - メインUIの変更
   - `Views/TransactionFormView.swift` - Transaction入力フォーム（SubscriptionFormView.swiftから変更）
   - `Views/CategoryChartView.swift` - 円グラフ（GenreBreakdownView.swiftから変更）
   - `Views/AuthView.swift` - 認証画面（新規）
   - `SavlyApp.swift` - アプリエントリーポイント（OffsubApp.swiftから変更）

### iOS / iPadOS版技術スタック（更新）

| 項目 | 技術 |
|------|------|
| **フレームワーク** | SwiftUI |
| **チャート** | Swift Charts（iOS 16+） |
| **バックエンド** | Supabase Swift Client |
| **データ永続化** | Core Data または SwiftData（ローカルキャッシュ用） + Supabase（クラウド） |
| **認証** | Supabase Auth |
| **ストレージ** | Supabase Storage（レシート写真） |
| **通知** | UserNotifications（ローカル通知） |
| **画像選択** | PHPickerViewController / UIImagePickerController |
| **共有機能** | UIActivityViewController（ShareSheet） |
| **最小対応バージョン** | iOS 17.0+ / iPadOS 17.0+（Swift Charts + 最新SwiftUI機能を使用） |

### 追加で検討すべき機能（iOS版）
- **Widget**: Home Screen Widgetで月次サマリーを表示
- **App Intents**: Shortcutsアプリと連携したクイック登録
- **Share Extension**: 他のアプリからレシートを直接追加
- **Siri Integration**: 音声でトランザクション追加
- **Family Sharing**: 家族間でのデータ共有機能（SupabaseのRLSで実現）
