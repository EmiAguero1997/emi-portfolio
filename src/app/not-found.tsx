import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-404">
      <div className="not-found">
        <h1 className="not-found__title">Page not found</h1>
        <p className="not-found__text">This page doesn&apos;t exist.</p>
        <Link className="button" href="/">Back to the home page</Link>
      </div>
    </div>
  );
}
