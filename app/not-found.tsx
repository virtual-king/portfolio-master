import Link from "next/link";
export default function Missing() {
  return (
    <div className="wrap intro">
      <h1>Page not found</h1>
      <Link href="/projects">Browse case studies →</Link>
    </div>
  );
}
