import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="uk">
      <body>
        <main>
          <h1>Сторінку не знайдено</h1>
          <p>
            <Link href="/">На головну</Link>
          </p>
        </main>
      </body>
    </html>
  );
}
