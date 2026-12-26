import './style.css';
import { speak } from './words';

export async function generateMetadata() {
  return { title: (await speak()).words.list };
}
export default async function Layout({ children }) {
  return <html lang={(await speak()).language}><body>{children}</body></html>;
}
