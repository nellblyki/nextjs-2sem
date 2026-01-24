import Link from "next/link";
import "./globals.css";
import { Lavishly_Yours } from 'next/font/google'
import { AntdRegistry } from "@ant-design/nextjs-registry";
const lavishly = Lavishly_Yours({
  subsets: ['latin'],
  weight: ['400']
})
export default function RootLayout({ children }) {

  return (
    <html lang="en" //className={lavishly.className}
    >
      <body className="mt-5">
        <header className="flex justify-around mt-5">
          <div>
            <Link href='/'>LOGO</Link>
          </div>
          <nav className="flex gap-3">
            <Link href='/'>Главная</Link>
            <Link href='/about'>О нас</Link>
            <Link href='products'>Карточки</Link>
            <Link href='/producti'>Продукты</Link>
            <Link href='/users'>Пользователи</Link>
          </nav>
        </header>
        <main>
          <AntdRegistry>{children}</AntdRegistry>
        </main>
        <footer></footer>
      </body>
    </html>
  );
}
