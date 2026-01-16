import Link from "next/link";

export default function Header() {
  return (
    <header>
      <h1>This is a header.</h1>
      <Link href="/about">About</Link>
    </header>
  );
}