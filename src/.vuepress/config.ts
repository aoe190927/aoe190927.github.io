// .vuepress/config.ts
import { defineUserConfig } from "vuepress";
import { hopeTheme } from "vuepress-theme-hope";

export default defineUserConfig({
    base: "/",

  lang: "ja-JP",
  title: "セミゼミナール",
  description: "三浦の個人サイト",

  theme: hopeTheme({
    // フッターをサイト全体で非表示にする
    displayFooter: false,
  }),
    head: [
    ['meta', { name: 'robots', content: 'noindex' }],
    ['link', { rel: 'icon', href: '/assets/三浦.png' }],
  ],
});
