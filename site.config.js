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
    { part: 'node', count: 18960, until: 'Ready in', say: 'Node.js を起動しています' },
    { part: 'app', count: 23470, say: 'Next.js が最初のページを作っています' }
  ],
  parts: [
    { id: 'screen', name: '画面', about: 'React が引き継いで動く', colors: ['#ffffff', '#d5d0e2', '#c1bbd2'] },
    { id: 'app', name: 'Next.js + SQLite', about: 'Server Actions で SQLite に保存', logos: [[icon(next, '#000000'), 8, 26, 48], [icon(sqlite, '#003B57'), 60, 32, 36]], colors: ['#f2f2f2', '#444444', '#151515'] },
    { id: 'node', name: 'Node.js 24', about: '公式イメージのまま', logos: [[icon(node, '#417E38'), 24, 24, 52]], colors: ['#eaf5e8', '#5fa04e', '#417e38'] },
    { id: 'linux', name: 'Alpine Linux', about: 'arm64 用のファイル一式', logos: [[icon(alpine, '#0D597F'), 24, 24, 52]], colors: ['#e6f0f5', '#2a7299', '#0d597f'] },
    { id: 'nautra', name: 'Nautra', about: 'arm64 の命令を Wasm に変換', logos: [[nautra, 21, 21, 58]], colors: ['#160f30', '#654ff0', '#3c1aa6'] }
  ]
};
