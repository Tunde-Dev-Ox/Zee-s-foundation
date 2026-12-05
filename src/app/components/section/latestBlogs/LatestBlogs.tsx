import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { contentfulClient } from "@/lib/contentfulClient";

type LatestPost = {
  id: string;
  title: string;
  slug: string;
  category: string;
  publishedDate: string;
  imageUrl?: string;
};

async function getLatestPosts(): Promise<LatestPost[]> {
  try {
    const response = await contentfulClient.getEntries({
      content_type: "ngoblog",
      order: ["-fields.publishedDate"] as any,
      limit: 3,
    });

    return response.items.map((item: any) => {
      const imageUrl = item.fields.featuredImage?.fields?.file?.url;

      return {
        id: item.sys.id,
        title: item.fields.title ?? "Untitled story",
        slug: item.fields.slug ?? "",
        category: item.fields.category ?? "Community",
        publishedDate: item.fields.publishedDate
          ? String(item.fields.publishedDate)
          : "",
        imageUrl: imageUrl
          ? imageUrl.startsWith("//")
            ? `https:${imageUrl}`
            : imageUrl
          : undefined,
      };
    }).filter((post: LatestPost) => post.slug);
  } catch {
    return [];
  }
}

function formatDate(value: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default async function LatestBlogs() {
  const posts = await getLatestPosts();

  return (
    <section aria-labelledby="latest-blogs-title" className="bg-[#f3f0e9] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-9 flex flex-col gap-5 border-b border-[#d8d0c2] pb-7 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:pb-9">
          <div>
            <p className="mb-3 flex items-center gap-2 text-sm font-medium text-(--primary)">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-(--primary)" />
              From the Zira journal
            </p>
            <h2 id="latest-blogs-title" className="text-4xl leading-none tracking-[-0.045em] text-(--primary) sm:text-5xl lg:text-6xl">
              Latest stories
            </h2>
          </div>
          <Link
            href="/blog"
            className="group inline-flex w-fit items-center gap-2 rounded-md border border-(--primary) px-4 py-2.5 text-base text-(--primary) transition-colors focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
          >
            View all stories
            <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {posts.length > 0 ? (
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-7">
            {posts.map((post) => {
              const date = formatDate(post.publishedDate);

              return (
                <article key={post.id} className="group min-w-0">
                  <Link href={`/blog/${post.slug}`} className="block focus-visible:rounded-xl focus-visible:outline-offset-4 focus-visible:outline-(--primary)">
                    <div className="relative mb-5 aspect-[1.48] overflow-hidden bg-[#dfe5d9]">
                      {post.imageUrl ? (
                        <Image
                          src={post.imageUrl}
                          alt={post.title}
                          fill
                          unoptimized
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center bg-gradient-to-br from-[#dfe8dc] to-[#cbd8ca] text-[#194b32]">
                          <BookOpen size={38} strokeWidth={1.2} aria-hidden="true" />
                        </div>
                      )}
                      <span className="absolute bottom-3 left-3 rounded-md bg-[#f8f6f0]/95 px-3 py-1.5 text-xs font-medium text-[#194b32] backdrop-blur-sm">
                        {post.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-(--tertiary) sm:text-sm">
                      {date && <time dateTime={post.publishedDate}>{date}</time>}
                      {date && <span aria-hidden="true">·</span>}
                      <span>Zira Journal</span>
                    </div>
                    <h3 className="mt-3 text-2xl leading-snug tracking-[-0.025em] text-[#194b32] transition-colors group-hover:text-[#527553] sm:text-[1.7rem]">
                      {post.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#194b32]">
                      Read story
                      <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="rounded-xl border border-[#d8d0c2] bg-white/55 px-6 py-10 text-center text-[#687268]">
            New stories from our community are coming soon.
          </p>
        )}
      </div>
    </section>
  );
}
