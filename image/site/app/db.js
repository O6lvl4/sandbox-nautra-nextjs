import { DatabaseSync } from 'node:sqlite';

function open() {
  const db = new DatabaseSync('/tmp/todo.sqlite');
  db.exec('create table if not exists todo (id integer primary key, title text not null, done integer not null default 0)');
  for (const title of ['Server Actions で追加する', 'SQLite に保存する', '終わったら消す']) db.prepare('insert into todo (title) values (?)').run(title);
  return db;
}
export const db = () => (globalThis.todo ??= open());
