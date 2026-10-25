import fs from 'fs';
import path from 'path';

const brainDir = 'C:\\Users\\DOCENTE FIME\\.gemini\\antigravity-ide\\brain\\e61d79c0-14a8-4c3d-80f0-2150fe2f384f';
const targetDir = path.resolve('public/images');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const files = fs.readdirSync(brainDir);

const mapping = [
  { prefix: 'narnia_hero_bg', dest: 'hero_narnia.jpg' },
  { prefix: 'book_sweet_forever', dest: 'book_1.jpg' },
  { prefix: 'book_motherland', dest: 'book_2.jpg' },
  { prefix: 'book_royal_witch', dest: 'book_3.jpg' },
  { prefix: 'book_the_10_12', dest: 'book_4.jpg' },
  { prefix: 'book_short_stories', dest: 'book_5.jpg' },
  { prefix: 'book_queen_lombard', dest: 'book_6.jpg' },
  { prefix: 'blog_magic', dest: 'blog_1.jpg' },
  { prefix: 'blog_pooh', dest: 'blog_2.jpg' },
  { prefix: 'blog_narnia', dest: 'blog_3.jpg' },
  { prefix: 'promo_dream_harbor', dest: 'promo_dream_harbor.jpg' },
  { prefix: 'promo_cookbooks', dest: 'promo_cookbooks.jpg' },
  { prefix: 'promo_paddington', dest: 'promo_paddington.jpg' }
];

for (const m of mapping) {
  const matched = files.find(f => f.startsWith(m.prefix) && f.endsWith('.jpg'));
  if (matched) {
    fs.copyFileSync(path.join(brainDir, matched), path.join(targetDir, m.dest));
    console.log(`Copied ${matched} -> ${m.dest}`);
  }
}
