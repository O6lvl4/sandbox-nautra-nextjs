import { headers } from 'next/headers';

const words = {
  en: { list: 'To do', write: 'What to do', add: 'Add', finish: 'Mark as done', undo: 'Mark as not done', remove: 'Delete', open: 'Seconds this page has been open:' },
  ja: { list: 'やること', write: 'やることを書く', add: '追加', finish: '完了にする', undo: '未完了に戻す', remove: '削除', open: 'この画面を開いてからの秒数：' },
  zh: { list: '待办事项', write: '写下要做的事', add: '添加', finish: '标为完成', undo: '标为未完成', remove: '删除', open: '此页面已打开的秒数：' }
};

// The page around the application asks in the language chosen there.
export async function speak() {
  const asked = ((await headers()).get('accept-language') ?? '').slice(0, 2);
  const language = asked in words ? asked : 'en';
  return { language, words: words[language] };
}
