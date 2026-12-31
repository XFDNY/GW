## Hi there 👋

<!--
**XFDNY/XFDNY** is a ✨ _special_ ✨ repository because its `README.md` (this file) appears on your GitHub profile.

Here are some ideas to get you started:

- 🔭 I’m currently working on ...
- 🌱 I’m currently learning ...
- 👯 I’m looking to collaborate on ...
- 🤔 I’m looking for help with ...
- 💬 Ask me about ...
- 📫 How to reach me: ...
- 😄 Pronouns: ...
- ⚡ Fun fact: ...
-->

## 如何更新网站资讯（不用改代码）

1. 双击打开网站文件夹里的 **资讯管理.html**（内部工具，不要挂到对外导航）。
2. 在左侧表单填写标题、分类、日期（摘要、链接选填），点 **添加资讯**；已有资讯可在右侧列表 **编辑 / 删除 / 置顶**。
3. 点绿色按钮 **保存并下载数据文件**，浏览器会下载 **资讯数据.js**。
4. 把下载的 资讯数据.js 复制到本网站文件夹，**替换同名旧文件**，刷新 首页.html / 资讯动态.html 即可看到更新。
5. 发布到线上：把整个文件夹同步到 git 仓库并推送 GitHub（GW 仓库），Cloudflare 会自动部署。

说明：
- 首页焦点卡片自动取最新 3 条带摘要的资讯；各分类列表自动取该分类最新 8 条。
- 资讯数据.js 由管理页自动生成，请不要手工编辑。
- 分类固定为：公司要闻、综合新闻、媒体聚焦、国资动态。
