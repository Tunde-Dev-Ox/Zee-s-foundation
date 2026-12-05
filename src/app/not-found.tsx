'use client';

import Link from 'next/link';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';

export default function NotFound() {
  return (
    <div className="bg-white overflow-x-hidden min-h-screen flex flex-col">
      <Header variant="solid" />
      <main id="main-content" className="flex-grow flex items-center justify-center px-5 pt-52 pb-20 max-[768px]:pt-32">
        <div
          className="max-w-2xl mx-auto text-center"
        >
          {/* 404 Number */}
          <h1
            className="text-9xl font-black text-green-600 mb-4 leading-none"
            aria-label="404"
          >
            404
          </h1>
        </div>
        {/* Error Message */}
        <h2
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
        >
          Page Not Found
        </h2>

        <p
          className="text-lg text-gray-600 mb-8 max-w-md mx-auto"
        >
          Sorry, we couldn&apos;t find the page you&apos;re looking for. The page might have been moved, deleted, or the URL might be incorrect.
        </p>

        {/* Action Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/"
            className="bg-[#9bdd55] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#89cc4e] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Go to Homepage
          </Link>
          <Link
            href="/blog"
            className="border-2 border-[#9bdd55] text-[#9bdd55] font-semibold px-8 py-3 rounded-full hover:bg-[#9bdd55] hover:text-white transition-all duration-300"
          >
            Read Our Blog
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mt-12 pt-8 border-t border-gray-200"
        >
          <p className="text-sm text-gray-500 mb-4">Popular Pages:</p>
          <nav aria-label="Popular pages" className="flex flex-wrap justify-center gap-4">
            <Link href="/our-mission" className="text-green-700 hover:text-green-800 underline">
              Our Mission
            </Link>
            <Link href="/donate" className="text-green-700 hover:text-green-800 underline">
              Donate
              className="mt-12 pt-8 border-t border-gray-200"
            </Link>
          </nav>
        </div>
        <p className="text-sm text-gray-500 mb-4">Popular Pages:</p>
        <nav aria-label="Popular pages" className="flex flex-wrap justify-center gap-4">
          <Link href="/our-mission" className="text-green-700 hover:text-green-800 underline">
            Our Mission
          </Link>
          <Link href="/donate" className="text-green-700 hover:text-green-800 underline">
            Donate
          </Link>
          <Link href="/volunteer" className="text-green-700 hover:text-green-800 underline">
            Volunteer
          </Link>
          <Link href="/contact" className="text-green-700 hover:text-green-800 underline">
            Contact
          </Link>
        </nav>
      </main >
      <Footer />
    </div >
  );
}

