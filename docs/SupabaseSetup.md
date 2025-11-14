# Savly Supabase セットアップメモ

## プロジェクト概要
- ダッシュボード: https://supabase.com/dashboard/project/kdphwxolgprludsfxzxv
- 利用サービス: PostgreSQL、Auth、Storage、Realtime
- 目的: Savly Web/iOS 双方で共通利用するリアルタイム家計簿バックエンド

## 接続情報と環境変数
アプリ側からは以下の環境変数を利用:

```env
VITE_SUPABASE_URL=https://kdphwxolgprludsfxzxv.supabase.co
VITE_SUPABASE_ANON_KEY=<anon-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key> # サーバー or 管理用途のみ
```

> ※ anon キーはアプリ配布時に安全な手段で注入。service_role はローカル管理や Edge Functions 用途に限定。

## 実装済みスキーマ
### `public.transactions`
| カラム | 型 | 備考 |
|--------|----|------|
| `id` | UUID | `gen_random_uuid()` |
| `user_id` | UUID | `auth.users.id` 参照、ON DELETE CASCADE |
| `date` | DATE | 取引日 |
| `amount` | NUMERIC(12,2) | 金額 (円) |
| `category` | TEXT | 固定10カテゴリを想定 |
| `description` | TEXT | 任意メモ |
| `receipt_url` | TEXT | Supabase Storage へのパス |
| `created_at` | TIMESTAMPTZ | `now()` |
| `updated_at` | TIMESTAMPTZ | `now()` + trigger 更新 |

インデックス: `user_id`, `date`, `category`

### `public.budgets`
| カラム | 型 | 備考 |
|--------|----|------|
| `id` | UUID | `gen_random_uuid()` |
| `user_id` | UUID | `auth.users.id` 参照 |
| `category` | TEXT | カテゴリ名 |
| `amount` | NUMERIC(12,2) | 予算額 |
| `month` | DATE | 月初日を想定 |
| `created_at` | TIMESTAMPTZ | `now()` |
| `updated_at` | TIMESTAMPTZ | trigger |

制約: `(user_id, category, month)` ユニーク、`user_id`/`month` インデックス

### 更新トリガー
```sql
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;
```
- `transactions`, `budgets` の `BEFORE UPDATE` で適用済み

## Row Level Security (RLS)
両テーブルに RLS を有効化し、以下ポリシーを適用済み。

```sql
create policy "Users can view own transactions"
  on public.transactions for select
  using (auth.uid() = user_id);

create policy "Users can insert own transactions"
  on public.transactions for insert
  with check (auth.uid() = user_id);

create policy "Users can update own transactions"
  on public.transactions for update
  using (auth.uid() = user_id);

create policy "Users can delete own transactions"
  on public.transactions for delete
  using (auth.uid() = user_id);
```
`budgets` も同様に view/insert/update/delete ポリシーを設定。

## Storage 設定
- バケット: `receipts`（非公開）
- RLS: `storage.objects` に対して、`bucket_id = 'receipts' AND owner = auth.uid()` のみ select/insert/update/delete を許可。
- 画像アップロード時は `storage.from('receipts').upload()` を利用し、ファイルパスを `receipt_url` に保存。

## Realtime
- `transactions` テーブルで Realtime を有効化済み。`supabase.channel('public:transactions').on('postgres_changes', ...)` で購読し、UI をリアルタイム更新可能。
- `budgets` は必要になり次第 enable。

## 今後のタスク例
- Edge Functions で予算超過通知等を実装する場合、サービスロールキーを使用。
- ダミーデータ投入用 SQL / Seed スクリプトの作成。
- Family Sharing 用の追加 RLS（共有グループ）を設計する際は別途ポリシーを追記。

## 実行履歴
1. `create_transactions_and_budgets`（2025-11-14）
   - テーブル作成、トリガー、インデックス設定
2. `enable_rls_policies`（2025-11-14）
   - transactions / budgets の RLS ポリシー設定
3. `storage_receipts_policies`（2025-11-14）
   - `receipts` バケット作成、Storage RLS 設定

> 追加マイグレーションを作成したら、本ファイルに追記し、Supabase Dashboard の Migration 名と合わせて管理する。
