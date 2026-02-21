import Link from "next/link";

export default function HomePage() {
  return (
    <main className="container">
      <h1>AI Community Membership Kit</h1>
      <p>Open the community experience.</p>
      <Link href="/community" className="button">
        Go to Community
      </Link>
    </main>
  );
}
