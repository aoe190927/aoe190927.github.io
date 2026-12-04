import { defineUserConfig } from "vuepress";

import theme from "./theme.js";

export default defineUserConfig({
  base: "/",

  lang: "ja-JP",
  title: "セミゼミナール",
  description: "三浦の個人サイト",

  theme,

  // Enable it with pwa
  // shouldPrefetch: false,
   head: [
    ['meta', { name: 'robots', content: 'noindex' }],
    ['link', { rel: 'icon', href: '/assets/三浦.png' }],
  ],
});