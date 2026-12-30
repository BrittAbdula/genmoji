export const siteConfig = {
  name: "Genmoji Online",
  description: "Turn yourself and your friends into emoji. Add a selfie, tap an emoji and become it, or describe any emoji in words. Free, in your browser.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://genmojionline.com",

  // SEO & Sharing
  seo: {
    title: "Genmoji Online: Online Emoji Maker",
    titleTemplate: "%s | Genmoji Online",
    defaultTitle: "Genmoji Online: Online Emoji Maker",
    openGraph: {
      locale: "en_US",
      siteName: "Genmoji Online",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Two friends turned into emoji" }],
    },
    twitter: {
      handle: "@genmojionline",
      site: "@genmojionline",
      cardType: "summary_large_image",
    },
  },

  // 分享配置
  sharing: {
    defaultText: "Check out this awesome genmoji I made with Genmoji Online!",
    hashtags: ["Genmoji", "AIGenmoji", "CustomGenmoji"],
    platforms: {
      twitter: {
        text: "Create your own custom genmojis with AI ✨",
        via: "genmojionline",
      },
      facebook: {
        quote: "Create custom genmojis that look just like Apple's with AI",
      },
      linkedin: {
        title: "Genmoji Online - AI Genmoji Generator",
        summary: "Create custom genmojis with artificial intelligence",
      }
    }
  },
};
