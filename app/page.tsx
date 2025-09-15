import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-5xl font-bold">Welcome to my Mini Blog</h1>
      <p className="mt-4 text-slate-400">
        This is a demo project to learn the fundamentals of Next.js.
      </p>
    </main>
  );
}
