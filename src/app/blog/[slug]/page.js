import Navbar from "@/componts/nav";
import Footer from "@/componts/footer";

import BlogContent from "./components/BlogContent.js";
import BlogTOC from "./components/BlogTOC.js";

import axios from "axios";
import { notFound } from "next/navigation";

import {
  extractHeadings,
  addIdsToHeadings,
  getReadingTime,
  formatDate,
} from "./utils/blogHelpers";
import { Breadcrumb } from "@/componts/breadcrumb";
import RecentPosts from "./components/relative-blog.js";
import { baseUrl } from "@/lib/utils.js";

export async function getRecentBlogs(currentSlug) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch blogs");
    }

    const data = await res.json();

    const blogs = data.data.products
      .filter((blog) => blog.slug !== currentSlug)
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 4);

    return blogs;
  } catch (error) {
    return [];
  }
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getBlog(slug);
  if (!data) {
    return {
      title: "Page Not Found",
      description: "The page you are looking for does not exist.",
    };
  }
  return {
    title: data?.meta_title ? data?.meta_title : data?.title,
    description: data?.meta_description,
    keywords: data?.meta_keywords,
    alternates: {
      canonical: `https://www.timeskrane.com/blog/${data?.slug}`,
    },
    openGraph: {
      title: data?.meta_title ?? data?.title,
      description: data?.meta_description,
      images: data?.image,
      type: "website",
    },
  };
}

// Returns null when the blog does not exist (API 404) instead of throwing,
// so a wrong URL shows the 404 page rather than a server error.
const getBlog = async (slug) => {
  try {
    const { data } = await axios.get(`${baseUrl}/blogs/get-by-slug/${slug}`);
    return data?.data ?? null;
  } catch (error) {
    console.error("Error fetching blog:", error?.response?.status, slug);
    return null;
  }
};

export default async function BlogPage({ params }) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) notFound();
  const recentBlogs = await getRecentBlogs(slug);
  const headings = extractHeadings(blog.content);
  const content = addIdsToHeadings(blog.content, headings);
  return (
    <>
      <Navbar />

      <Breadcrumb
        title={blog.title}
        backgroundImage="/img/header1.webp"
        items={[
          {
            label: blog.title,
            href: `/blog/${blog.slug}`,
            isCurrent: true,
          },
        ]}
      />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 mb-12">
        <div className="mx-auto  px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-4">
            <BlogTOC
              headings={headings}
              className="order-2 lg:order-1 lg:col-span-3 w-full"
            />

            <BlogContent
              // title={blog.title}
              content={content}
              img={blog.pictures[0]}
              className="order-1 lg:order-2 lg:col-span-6"
            />

            <RecentPosts
              blogs={recentBlogs}
              className="order-3 lg:order-3 lg:col-span-3"
            />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
