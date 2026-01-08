import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image

          src="data:image/jpeg;base64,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"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the page.tsx file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
