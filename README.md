# HondaBlog

个人博客。项目与博客数据来自 Supabase，支持登录/注册与管理员后台。

## Supabase 配置

1. 在 [Supabase](https://supabase.com) 创建项目，在 **Settings → API** 中复制 `Project URL` 与 `anon public` key。
2. 在项目根目录创建 `.env.local`，参考 `.env.example` 填入 `NEXT_PUBLIC_SUPABASE_URL` 与 `NEXT_PUBLIC_SUPABASE_ANON_KEY`。
3. 在 Supabase Dashboard → **SQL Editor** 中依次执行：
   - `supabase/migrations/001_initial_schema.sql`（建表与 RLS）
   - `supabase/seed.sql`（可选：导入示例项目与文章）
4. **登录说明**：seed 不包含用户账号。请先打开本站 **注册** 页面注册账号，再用该邮箱和密码**登录**。若出现 `Invalid login credentials`，表示邮箱不存在或密码错误，请确认已注册且密码正确（若开启了邮箱确认，需先点邮件中的链接验证后再登录）。
5. **注册报错「Error sending confirmation email」**：说明 Supabase 在发验证邮件时失败（默认 SMTP 未配置或仅限团队邮箱）。可在 **Authentication → Providers → Email** 中关闭 **Confirm email**，注册后即可直接登录；或配置 **Project Settings → Auth → SMTP** 使用自定义发信。
6. 管理员：在 **Table Editor → profiles** 中，将对应用户的 `role` 改为 `admin`。
