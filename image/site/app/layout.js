import './style.css';
export const metadata = { title: 'やること' };
export default function Layout({ children }) {
  return <html lang="ja"><body>{children}</body></html>;
}
