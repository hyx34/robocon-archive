# RC Archive · ROBOCON 主赛机械开源图鉴

[打开网站](https://hyx34.github.io/robocon-archive/)　·　[高校战队](https://hyx34.github.io/robocon-archive/?page=teams)　·　[全部资料](https://hyx34.github.io/robocon-archive/?page=index)　·　[补充或纠错](https://github.com/hyx34/robocon-archive/issues/new?template=resource.yml)

- 从主赛机械图纸入手，查同一台车的控制、硬件和算法。专项赛、国际赛及通用模块可以在赛项中切换。
- 按 `/` 聚焦搜索框，校名、队名、车型和机构名可以用空格组合。试试 [华工 R1 接线](https://hyx34.github.io/robocon-archive/?q=华工+R1+接线) 或 [上台阶](https://hyx34.github.io/robocon-archive/?q=上台阶)。
- 点卡片看目录、分支与相关项目。点右下角来源直达原作者。书签仅保存在当前浏览器，详情中的分享链接不含收藏信息。

## 先看几台车

| 从哪里开始 | 适合查什么 | 原始资料 |
|---|---|---|
| [暨南大学 SSR · 2026](https://hyx34.github.io/robocon-archive/?id=gh-r93) | 双车装配体、两版 R2 电控和上下台阶 | [双车机械](https://github.com/JNUSSR/JNUSSR-kungfu-quest-2026-mech) · [台阶控制](https://github.com/JNUSSR/Climbing_R2_czh) |
| [深圳职业技术大学 · 2026](https://hyx34.github.io/robocon-archive/?id=rc-4319) | 从发布帖找板卡、电控与算法 | [机械发布帖](https://rcbbs.top/t/topic/4319) · [整车电控](https://github.com/AlexiaQAQ/Robocon2026) |
| [华南理工大学 RobotIC · 2026](https://hyx34.github.io/robocon-archive/?id=gh-r196) | 硬件清单、信号线和机械臂分控 | [R1 主控](https://github.com/SCUT-RobotIC/RC2026_R1) · [机械臂分支](https://github.com/SCUT-RobotIC/RC2026_R1/tree/Ver2_roboArm) |

## 资料如何更新

数据统一维护在 [data](./data) 的 JSON 分册里。无需复制源码、图纸或网盘附件。新资料可按[投稿说明](./CONTRIBUTING.md)补充，保留原始链接和作者署名。

推送到 `main` 后，[发布工作流](https://github.com/hyx34/robocon-archive/actions/workflows/pages.yml)会测试构建器、检查格式和重复地址，再把通过检查的版本部署到 GitHub Pages。Pull Request 只执行检查。站点的搜索、筛选和统计使用同一份构建结果。数据校验失败时不会部署。

项目使用原生 HTML、CSS、JavaScript 与 SVG。以 Node.js 24 运行 `node --test scripts/build.test.mjs` 和 `node scripts/build.mjs` 即可检查数据并构建。网页通过 HTTP 加载生成的 `catalog.json`，无需额外数据库或外部脚本。

## 收录说明

本站为非官方资料索引。按独立主地址收录，附属文件、目录与关联项目链接不另计数。学校分组以公开署名为线索，未能核实学校时保留发布账号。按主赛、专项、国际和通用区分，不同赛季的规则与实装版本应另核。

资料由公开项目页、学校及战队发布帖整理。检索入口包括 [ROBOCON 资料站](https://rcbbs.top/c/6-category/6)、[Robocon 开源档案](https://uwvwko-zzz.github.io/robocon-opensource/)、[立创开源硬件](https://oshwhub.com/) 和各队在 GitHub、Gitee 的仓库。站内索引的是 RC 项目，部分 RC 原帖首发于其他赛事社区。

图示为原创机构示意。原始资料的作者、适用版本、许可与引用要求以各自来源为准。公开页面不保证所有附件可访问、工程可编译或模型适用于你的实车。
