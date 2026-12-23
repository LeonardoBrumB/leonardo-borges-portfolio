export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-7xl flex-col items-start justify-center px-5 pt-16 md:px-8">
      <h1 className="font-display text-5xl font-semibold leading-none md:text-7xl">This page does not exist.</h1>
      <p className="mt-6 text-lg text-soft">The link may be old or mistyped.</p>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" className="btn btn-ink mt-10">Back to the home page</a>
    </main>
  );
}
