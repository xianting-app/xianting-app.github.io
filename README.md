# 先停一下（网站版 v0.1）

纯静态网站：`index.html` + `style.css` + `content.js` + `app.js`，无后台、无登录、无任何外部请求。

## 运行
在本目录执行：

    python3 -m http.server 8080

然后打开 http://localhost:8080 。也可以直接双击 `index.html`。

## 部署
把整个目录丢到任意静态托管（GitHub Pages、Cloudflare Pages、Vercel、Netlify 等）即可。

## 数据规则
练习不留记录，输入内容只在内存里，刷新即消失。只有用户主动写的「下次遇到时」纸条存在浏览器 localStorage（最多 5 张），可删除，也可一键清除。没有统计、推送和上传。

## 与小程序版的关系
内容和流程一致。文案在 `content.js`，小程序版见 `../xianting`。

## 上线前
- 核实 `#/support` 里的 12356、120、110 是否为当时官方公布的号码
- 小猫目前是 emoji，正式版换成自绘或可商用授权的插画
- 如果放到国内服务器，需要域名备案；用海外静态托管则不需要
- 内测前准备好知情同意说明，反馈不收事件原文
