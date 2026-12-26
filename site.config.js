import alpine from 'simple-icons/icons/alpinelinux.svg?raw';
import next from 'simple-icons/icons/nextdotjs.svg?raw';
import node from 'simple-icons/icons/nodedotjs.svg?raw';
import sqlite from 'simple-icons/icons/sqlite.svg?raw';
import { icon } from './logos/icon.js';
import nautra from './logos/nautra.svg?url';

export default {
  id: 'sandbox-nautra-nextjs',
  name: 'Next.js',
  opens: '',
  port: 8000,
  memoryMiB: 1024,
  // What comes up in turn: how many pieces of arm64 code Nautra has translated by then (measured,
  // for the picture only), and what the server prints when it has.
  steps: [
    { part: 'node', count: 11350, until: 'Ready in', say: { en: 'Starting Node.js', ja: 'Node.js を起動しています', zh: '正在启动 Node.js' } },
    { part: 'app', count: 14290, say: { en: 'Next.js is making the first page', ja: 'Next.js が最初のページを作っています', zh: 'Next.js 正在生成首页' } }
  ],
  parts: [
    { id: 'screen', name: { en: 'Screen', ja: '画面', zh: '画面' }, about: { en: 'React takes over from here', ja: 'React が引き継いで動く', zh: '由 React 接管运行' }, colors: ['#ffffff', '#d5d0e2', '#c1bbd2'] },
    { id: 'app', name: 'Next.js + SQLite', about: { en: 'Server Actions save to SQLite', ja: 'Server Actions で SQLite に保存', zh: '通过 Server Actions 存入 SQLite' }, logos: [[icon(next, '#000000'), 8, 26, 48], [icon(sqlite, '#003B57'), 60, 32, 36]], colors: ['#f2f2f2', '#444444', '#151515'] },
    { id: 'node', name: 'Node.js 24', about: { en: 'The official image, as it is', ja: '公式イメージのまま', zh: '官方镜像，未作改动' }, logos: [[icon(node, '#417E38'), 24, 24, 52]], colors: ['#eaf5e8', '#5fa04e', '#417e38'] },
    { id: 'linux', name: 'Alpine Linux', about: { en: 'Its files for arm64', ja: 'arm64 用のファイル一式', zh: 'arm64 版的全部文件' }, logos: [[icon(alpine, '#0D597F'), 24, 24, 52]], colors: ['#e6f0f5', '#2a7299', '#0d597f'] },
    { id: 'nautra', name: 'Nautra', about: { en: 'Translates arm64 code to Wasm', ja: 'arm64 の命令を Wasm に変換', zh: '把 arm64 指令转换为 Wasm' }, logos: [[nautra, 21, 21, 58]], colors: ['#160f30', '#654ff0', '#3c1aa6'] }
  ]
};
