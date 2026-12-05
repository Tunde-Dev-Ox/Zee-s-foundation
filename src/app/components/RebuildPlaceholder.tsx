import Link from "next/link";
import Header from "./header/Header";
import Footer from "./footer/Footer";

type RebuildPlaceholderProps = {
  pageName: string;
};

export default function RebuildPlaceholder({ pageName }: RebuildPlaceholderProps) {
  return (
    <>
      <Header variant="solid" />
      <main
        id="main-content"
        className="flex min-h-[58vh] items-center justify-center bg-[#f5f2eb] px-5 py-20"
      >
        <div className="w-full max-w-2xl rounded-[2rem] border border-[#ded8ca] bg-[#fbfaf6] px-7 py-14 text-center shadow-sm sm:px-12 sm:py-20">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#8d7048]">
            {pageName}
          </p>
          <h1 className="mt-4 font-ultra text-4xl leading-tight text-[#173b2d] sm:text-5xl">
            We’re rebuilding this page.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#62645b] sm:text-lg">
            We’re creating a more helpful experience for our community. Please check back soon.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#173b2d] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#24543b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173b2d]"
          >
            Back to home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
