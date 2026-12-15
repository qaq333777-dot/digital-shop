# 橙子数字商城：管理员后台部署说明

## 功能与限制
前台读取数据库商品；后台使用邮箱/密码登录，可新增、编辑、删除商品。采用 Supabase Auth、数据库和 RLS 权限策略。当前没有真实购物车结算、订单、支付、自动发货功能。

## 配置步骤
1. 在 https://supabase.com 注册并创建项目。
2. 打开 Supabase 的 SQL Editor，把 `supabase_setup.sql` 全部复制进去并执行。
3. 在 Authentication → Users → Add user 创建管理员邮箱和密码。不要把密码发给我。
4. 在 Users 列表复制该用户的 UID。
5. 回到 SQL Editor 执行：`insert into public.admin_users (user_id) values ('替换成刚才的UID');`
6. 在 Project Settings → API 复制 Project URL 和 anon/public（或 publishable）key。
7. 编辑 `config.js`，将 URL 和 anon/public key 填入引号内。
8. 把本文件夹全部文件上传到 GitHub 的 `digital-shop` 仓库根目录，覆盖同名旧文件。Vercel 会自动重新部署。
9. 打开 `https://你的域名/admin.html`，用第 3 步的邮箱和密码登录。

## 安全
绝对不要把 service_role/secret key、数据库密码放入前端代码或 GitHub，也不要发给任何人。只将 anon/public key 放入 config.js；管理员权限由 RLS 和 admin_users 表控制。不要在前端写死管理员密码。

只管理自己拥有合法销售权的商品。真实收款、订单、库存、退款和自动交付仍需另行开发与安全测试。