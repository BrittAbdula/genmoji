/** The drawing styles people can pick. Names come from `generator.models` in the messages. */
export interface EmojiStyle {
  id: string;
  image: string;
  subStyles?: { id: string; name: string; image: string }[];
  /** English only, kept because these pages are found through it. */
  seoTitle: string;
  seoDescription: string;
}

export const STYLES: EmojiStyle[] = [
  {
    id: 'genmoji',
    image: 'https://store.genmojionline.com/cdn-cgi/imagedelivery/DEOVdDdfeGzASe0KdtD7FA/4ad1e218-eae7-4976-8496-b68cd6374f00/public',
    seoTitle: 'iOS Apple Genmoji Generator - Default High-Quality Custom Genmojis',
    seoDescription: 'Create iOS Apple-style genmojis with our default AI generator. Clean, modern design with rounded corners and soft gradients, perfect for all messaging platforms.',
  },
  {
    id: 'sticker',
    image: 'https://store.genmojionline.com/cdn-cgi/imagedelivery/DEOVdDdfeGzASe0KdtD7FA/8ef04dd2-6612-496a-d2ea-bada5ccf9400/public',
    seoTitle: 'Sticker Generator - Fun & Colorful Custom Stickers',
    seoDescription: 'Create fun and colorful sticker-style genmojis. Perfect for casual conversations and social media posts.',
  },
  {
    id: 'chibi',
    image: 'https://store.genmojionline.com/cdn-cgi/imagedelivery/DEOVdDdfeGzASe0KdtD7FA/40baee31-30d2-4890-e853-e9fbd07ab000/public',
    seoTitle: 'Chibi Genmoji Generator - Cute Mini Character Custom Emojis',
    seoDescription: 'Create adorable chibi-style genmojis with cute proportions, expressive faces, and playful character energy.',
  },
  {
    id: 'plushie',
    image: 'https://store.genmojionline.com/cdn-cgi/imagedelivery/DEOVdDdfeGzASe0KdtD7FA/c084cf24-fc12-4f80-1b7c-76cab6b2da00/public',
    seoTitle: 'Plushie Genmoji Generator - Soft Toy Style Custom Emojis',
    seoDescription: 'Create plushie-style genmojis with soft toy aesthetics, cozy texture, and warm handcrafted charm.',
  },
  {
    id: 'keychain',
    image: '/emojis/keychain.png',
    seoTitle: 'Keychain Genmoji Generator - Mini Charm Custom Emojis',
    seoDescription: 'Create keychain-style genmojis that look like tiny collectible charms with polished surfaces and compact design.',
  },
  {
    id: 'doodle',
    image: 'https://store.genmojionline.com/cdn-cgi/imagedelivery/DEOVdDdfeGzASe0KdtD7FA/671e0a40-ff72-4531-069f-6c86cb801200/public',
    seoTitle: 'Doodle Genmoji Generator - Sketch Style Custom Emojis',
    seoDescription: 'Create doodle-style genmojis with playful sketch lines, spontaneous charm, and creative hand-drawn personality.',
  },
  {
    id: 'gemstickers',
    image: '/emojis/handdrawn.png',
    subStyles: [
      { id: 'pop-art', name: 'Pop Art', image: 'https://gstatic.com/synthidtextdemo/images/gemstickers/dot/pop_art_love.png' },
      { id: 'japanese-matchbox', name: 'Japanese Matchbox', image: 'https://gstatic.com/synthidtextdemo/images/gemstickers/dot/matchbox_no_text.png' },
      { id: 'cartoon-dino', name: 'Cartoon Dino', image: 'https://gstatic.com/synthidtextdemo/images/gemstickers/dot/dragon.png' },
      { id: 'pixel-art', name: 'Pixel Art', image: 'https://gstatic.com/synthidtextdemo/images/gemstickers/dot/pixel.png' },
      { id: 'royal', name: 'Royal', image: 'https://gstatic.com/synthidtextdemo/images/gemstickers/dot/royal.png' },
      { id: 'football-sticker', name: 'Football Sticker', image: 'https://gstatic.com/synthidtextdemo/images/gemstickers/dot/football.png' },
      { id: 'claymation', name: 'Claymation', image: 'https://gstatic.com/synthidtextdemo/images/gemstickers/dot/claymation.png' },
      { id: 'vintage-bollywood', name: 'Vintage Bollywood', image: 'https://gstatic.com/synthidtextdemo/images/gemstickers/dot/bolly.png' },
      { id: 'sticker-bomb', name: 'Sticker Bomb', image: 'https://gstatic.com/synthidtextdemo/images/gemstickers/dot/bomb.png' },
    ],
    seoTitle: 'Gem Stickers Generator - Premium Multi-Style Custom Stickers',
    seoDescription: 'Create premium gem-style genmojis with 9 unique sub-styles including pop art, pixel art, claymation, and more.',
  },
  {
    id: 'pixel',
    image: '/emojis/pixel.png',
    seoTitle: 'Pixel Art Genmoji Generator - Retro 8-bit Custom Emojis',
    seoDescription: 'Create retro pixel art style genmojis with classic 8-bit aesthetics. Perfect for gaming and nostalgic vibes.',
  },
  {
    id: 'handdrawn',
    image: '/emojis/handdrawn.png',
    seoTitle: 'Hand-drawn Genmoji Generator - Artistic Custom Emojis',
    seoDescription: 'Create artistic hand-drawn style genmojis with unique, personal touch. Perfect for creative and artistic expressions.',
  },
  {
    id: '3d',
    image: '/emojis/3d.png',
    seoTitle: '3D Genmoji Generator - Three-dimensional Custom Emojis',
    seoDescription: 'Create stunning 3D genmojis with depth and volume. Modern, realistic design perfect for professional presentations.',
  },
  {
    id: 'claymation',
    image: '/emojis/Claymation.png',
    seoTitle: 'Claymation Genmoji Generator - Clay Animation Custom Emojis',
    seoDescription: 'Create charming claymation style genmojis with clay animation aesthetics. Perfect for creative and playful expressions.',
  },
  {
    id: 'origami',
    image: '/emojis/Origami.png',
    seoTitle: 'Origami Genmoji Generator - Paper Folding Art Custom Emojis',
    seoDescription: 'Create beautiful origami style genmojis with paper folding art aesthetics. Elegant and minimalist design.',
  },
  {
    id: 'cross-stitch',
    image: '/emojis/Cross-stitch-Pixel.png',
    seoTitle: 'Cross-stitch Genmoji Generator - Embroidery Custom Emojis',
    seoDescription: 'Create charming cross-stitch style genmojis with embroidery aesthetics. Handcrafted and cozy design.',
  },
  {
    id: 'steampunk',
    image: '/emojis/Steampunk.png',
    seoTitle: 'Steampunk Genmoji Generator - Victorian Industrial Custom Emojis',
    seoDescription: 'Create unique steampunk style genmojis with Victorian industrial aesthetics. Perfect for fantasy and sci-fi themes.',
  },
  {
    id: 'liquid-metal',
    image: '/emojis/Liquid-Metal.png',
    seoTitle: 'Liquid Metal Genmoji Generator - Metallic Custom Emojis',
    seoDescription: 'Create stunning liquid metal style genmojis with metallic liquid aesthetics. Futuristic and sleek design.',
  },
  {
    id: 'flower-petals',
    image: '/emojis/flower-petals.png',
    seoTitle: 'Flower Petals Genmoji Generator - Floral Artistic Custom Emojis',
    seoDescription: 'Create elegant flower-petals style genmojis with layered petal textures and delicate floral aesthetics.',
  },
];
