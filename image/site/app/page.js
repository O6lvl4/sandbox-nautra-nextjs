import { revalidatePath } from 'next/cache';
import { version } from 'next/package.json';
import { db } from './db';
import Clock from './clock';

export const dynamic = 'force-dynamic';

async function add(form) {
  'use server';
  const title = String(form.get('title')).trim();
  if (title) db().prepare('insert into todo (title) values (?)').run(title);
  revalidatePath('/');
}
async function toggle(form) {
  'use server';
  db().prepare('update todo set done = 1 - done where id = ?').run(Number(form.get('id')));
  revalidatePath('/');
}
async function remove(form) {
  'use server';
  db().prepare('delete from todo where id = ?').run(Number(form.get('id')));
  revalidatePath('/');
}

export default function Page() {
  const rows = db().prepare('select * from todo order by id').all();
  return (
    <main>
      <h1>やること</h1>
      <form action={add} className="add"><input name="title" aria-label="やること" placeholder="やることを書く" /><button>追加</button></form>
      <ul>
        {rows.map(({ id, title, done }) => (
          <li key={id} className={done ? 'done' : ''}>
            <form action={toggle}><input type="hidden" name="id" value={id} /><button aria-label={done ? '未完了に戻す' : '完了にする'} className="check">{done ? '✓' : ''}</button></form>
            <span>{title}</span>
            <form action={remove}><input type="hidden" name="id" value={id} /><button className="remove">削除</button></form>
          </li>
        ))}
      </ul>
      <footer>Next.js {version}、Node.js {process.version}（{process.platform} {process.arch}）<br /><Clock /></footer>
    </main>
  );
}
